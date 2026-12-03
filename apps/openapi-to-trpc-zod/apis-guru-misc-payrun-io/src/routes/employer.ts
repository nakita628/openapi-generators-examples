import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AEAssessmentSchema,
  CisInstructionSchema,
  CisLineSchema,
  CisLineTypeSchema,
  CisTransactionSchema,
  CommentarySchema,
  DpsMessageSchema,
  EmployeeSchema,
  EmployeeSecretSchema,
  EmployeeSummarySchema,
  EmployerSchema,
  EmployerSecretSchema,
  EmployerSummarySchema,
  HolidaySchemeSchema,
  JournalInstructionSchema,
  JournalLineSchema,
  LinkCollectionSchema,
  LinkSchema,
  NominalCodeSchema,
  PayCodeSchema,
  PayInstructionSchema,
  PayLineSchema,
  PayRunSchema,
  PayScheduleSchema,
  PensionSchema,
  ReportLineSchema,
  ReportingInstructionSchema,
  RtiTransactionBaseSchema,
  SubContractorSchema,
  TagSchema,
  ThirdPartyTransactionSchema,
} from '../components'

const t = initTRPC.create()

export const EmployerRouter = t.router({
  getEmployerEmployerId: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(EmployerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        Employer: z
          .object({
            Address: z
              .object({
                Address1: z.string().meta({ description: "The addresss' line 1" }).exactOptional(),
                Address2: z.string().meta({ description: "The addresss' line 2" }).exactOptional(),
                Address3: z.string().meta({ description: "The addresss' line 3" }).exactOptional(),
                Address4: z.string().meta({ description: "The addresss' line 4" }).exactOptional(),
                Country: z.string().meta({ description: "The addresss' country" }).exactOptional(),
                Postcode: z
                  .string()
                  .meta({ description: "The addresss' postcode" })
                  .exactOptional(),
              })
              .meta({ description: "The employers' address" })
              .exactOptional(),
            ApprenticeshipLevyAllowance: z
              .number()
              .meta({ description: "The employers' apprenticeship levy allowance" })
              .exactOptional(),
            AutoEnrolment: z
              .object({
                Pension: z
                  .object({
                    '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
                    '@rel': z
                      .string()
                      .meta({ description: "The links' target type" })
                      .exactOptional(),
                    '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
                  })
                  .meta({ description: "The employer auto enrolments' pension" })
                  .exactOptional(),
                PostponementDate: z.iso
                  .date()
                  .meta({ description: "The employer auto enrolments' postponement date" })
                  .exactOptional(),
                PrimaryAddress: z
                  .object({
                    Address1: z
                      .string()
                      .meta({ description: "The addresss' line 1" })
                      .exactOptional(),
                    Address2: z
                      .string()
                      .meta({ description: "The addresss' line 2" })
                      .exactOptional(),
                    Address3: z
                      .string()
                      .meta({ description: "The addresss' line 3" })
                      .exactOptional(),
                    Address4: z
                      .string()
                      .meta({ description: "The addresss' line 4" })
                      .exactOptional(),
                    Country: z
                      .string()
                      .meta({ description: "The addresss' country" })
                      .exactOptional(),
                    Postcode: z
                      .string()
                      .meta({ description: "The addresss' postcode" })
                      .exactOptional(),
                  })
                  .meta({ description: "The employer auto enrolments' primary address" })
                  .exactOptional(),
                PrimaryEmail: z
                  .string()
                  .meta({ description: "The employer auto enrolments' primary email" })
                  .exactOptional(),
                PrimaryFirstName: z
                  .string()
                  .meta({ description: "The employer auto enrolments' primary first name" })
                  .exactOptional(),
                PrimaryJobTitle: z
                  .string()
                  .meta({ description: "The employer auto enrolments' primary job title" })
                  .exactOptional(),
                PrimaryLastName: z
                  .string()
                  .meta({ description: "The employer auto enrolments' primary last name" })
                  .exactOptional(),
                PrimaryTelephone: z
                  .string()
                  .meta({ description: "The employer auto enrolments' primary telephone" })
                  .exactOptional(),
                ReEnrolmentDayOffset: z
                  .int32()
                  .meta({ description: "The employer auto enrolments' re enrolment day offset" })
                  .exactOptional(),
                ReEnrolmentMonthOffset: z
                  .int32()
                  .meta({ description: "The employer auto enrolments' re enrolment month offset" })
                  .exactOptional(),
                RecentOptOutReEnrolmentExcluded: z
                  .boolean()
                  .meta({
                    description:
                      "The employer auto enrolments' recent opt out re enrolment excluded",
                  })
                  .exactOptional(),
                SecondaryAddress: z
                  .object({
                    Address1: z
                      .string()
                      .meta({ description: "The addresss' line 1" })
                      .exactOptional(),
                    Address2: z
                      .string()
                      .meta({ description: "The addresss' line 2" })
                      .exactOptional(),
                    Address3: z
                      .string()
                      .meta({ description: "The addresss' line 3" })
                      .exactOptional(),
                    Address4: z
                      .string()
                      .meta({ description: "The addresss' line 4" })
                      .exactOptional(),
                    Country: z
                      .string()
                      .meta({ description: "The addresss' country" })
                      .exactOptional(),
                    Postcode: z
                      .string()
                      .meta({ description: "The addresss' postcode" })
                      .exactOptional(),
                  })
                  .meta({ description: "The employer auto enrolments' secondary address" })
                  .exactOptional(),
                SecondaryEmail: z
                  .string()
                  .meta({ description: "The employer auto enrolments' secondary email" })
                  .exactOptional(),
                SecondaryFirstName: z
                  .string()
                  .meta({ description: "The employer auto enrolments' secondary first name" })
                  .exactOptional(),
                SecondaryJobTitle: z
                  .string()
                  .meta({ description: "The employer auto enrolments' secondary job title" })
                  .exactOptional(),
                SecondaryLastName: z
                  .string()
                  .meta({ description: "The employer auto enrolments' secondary last name" })
                  .exactOptional(),
                SecondaryTelephone: z
                  .string()
                  .meta({ description: "The employer auto enrolments' secondary telephone" })
                  .exactOptional(),
                StagingDate: z.iso
                  .date()
                  .meta({ description: "The employer auto enrolments' staging date" })
                  .exactOptional(),
              })
              .meta({ description: "The employers' auto enrolment" })
              .exactOptional(),
            BacsServiceUserNumber: z
              .string()
              .meta({ description: "The employers' bacs service user number" })
              .exactOptional(),
            BankAccount: z
              .object({
                AccountName: z
                  .string()
                  .meta({ description: "The bank accounts' account name" })
                  .exactOptional(),
                AccountNumber: z
                  .string()
                  .meta({ description: "The bank accounts' account number" })
                  .exactOptional(),
                BranchName: z
                  .string()
                  .meta({ description: "The bank accounts' branch name" })
                  .exactOptional(),
                Reference: z
                  .string()
                  .meta({ description: "The bank accounts' reference" })
                  .exactOptional(),
                SortCode: z
                  .string()
                  .meta({ description: "The bank accounts' sort code" })
                  .exactOptional(),
              })
              .meta({ description: "The employers' bank account" })
              .exactOptional(),
            CalculateApprenticeshipLevy: z
              .boolean()
              .meta({ description: "The employers' calculate apprenticeship levy" })
              .exactOptional(),
            ClaimEmploymentAllowance: z
              .boolean()
              .meta({ description: "The employers' claim employment allowance" })
              .exactOptional(),
            ClaimSmallEmployerRelief: z
              .boolean()
              .meta({ description: "The employers' claim small employer relief" })
              .exactOptional(),
            EffectiveDate: z.iso
              .date()
              .meta({ description: "The employers' effective date" })
              .exactOptional(),
            HmrcSettings: z
              .object({
                AccountingOfficeRef: z
                  .string()
                  .meta({ description: "The hmrc settingss' accounting office ref" })
                  .exactOptional(),
                COTAXRef: z
                  .string()
                  .meta({ description: "The hmrc settingss' c o t a x ref" })
                  .exactOptional(),
                ContactEmail: z
                  .string()
                  .meta({ description: "The hmrc settingss' contact email" })
                  .exactOptional(),
                ContactFax: z
                  .string()
                  .meta({ description: "The hmrc settingss' contact fax" })
                  .exactOptional(),
                ContactFirstName: z
                  .string()
                  .meta({ description: "The hmrc settingss' contact first name" })
                  .exactOptional(),
                ContactLastName: z
                  .string()
                  .meta({ description: "The hmrc settingss' contact last name" })
                  .exactOptional(),
                ContactTelephone: z
                  .string()
                  .meta({ description: "The hmrc settingss' contact telephone" })
                  .exactOptional(),
                EmploymentAllowanceOverride: z
                  .number()
                  .meta({ description: "The hmrc settingss' employment allowance override" })
                  .exactOptional(),
                Password: z
                  .string()
                  .meta({ description: "The hmrc settingss' password" })
                  .exactOptional(),
                SAUTR: z
                  .string()
                  .meta({ description: "The hmrc settingss' s a u t r" })
                  .exactOptional(),
                Sender: z
                  .enum([
                    'Employer',
                    'Individual',
                    'Company',
                    'Agent',
                    'Bureau',
                    'Partnership',
                    'Trust',
                    'Government',
                    'ActingInCapacity',
                    'Other',
                  ])
                  .meta({ description: "The hmrc settingss' sender" })
                  .exactOptional(),
                SenderId: z
                  .string()
                  .meta({ description: "The hmrc settingss' sender id" })
                  .exactOptional(),
                StateAidSector: z
                  .enum([
                    'Agriculture',
                    'FisheriesAquaculture',
                    'RoadTransport',
                    'Industrial',
                    'NotApplicable',
                  ])
                  .meta({ description: "The hmrc settingss' state aid sector" })
                  .exactOptional(),
                TaxOfficeNumber: z
                  .string()
                  .meta({ description: "The hmrc settingss' tax office number" })
                  .exactOptional(),
                TaxOfficeReference: z
                  .string()
                  .meta({ description: "The hmrc settingss' tax office reference" })
                  .exactOptional(),
              })
              .meta({ description: "The employers' hmrc settings" })
              .exactOptional(),
            MetaData: z
              .object({})
              .meta({ description: "The employers' meta data" })
              .exactOptional(),
            Name: z.string().meta({ description: "The employers' name" }).exactOptional(),
            NextRevisionDate: z.iso
              .date()
              .meta({ description: "The employers' next revision date" })
              .exactOptional(),
            Region: z
              .enum(['NotSet', 'England', 'Scotland', 'Wales'])
              .meta({ description: "The employers' region" })
              .exactOptional(),
            Revision: z.int32().meta({ description: "The employers' revision" }).exactOptional(),
            RuleExclusions: z
              .enum([
                'None',
                'NiMissingPayInstructionRule',
                'TaxMissingPayInstructionRule',
                'TaxCodeUpliftRule',
                'NiSetExpectedLetterRule',
                'NiDateOfBirthChangeRetrospectiveCRule',
                'NiDefermentStatusChangeRule',
                'NiEndContractedOutTransferRule',
                'PaymentAfterLeavingTaxCodeRule',
                'LeaverEndInstructionsRule',
                'P45StudentLoanInstructionRule',
                'P45TaxInstructionRule',
                'P45YtdTaxRule',
                'YtdInstructionRule',
                'TaxCodeRegionChangeRule',
                'AutoEnrolmentStatusChangeRule',
                'EmployeeDeceasedRule',
                'BenefitInstructionAutoEndRule',
              ])
              .meta({ description: "The employers' rule exclusions" })
              .exactOptional(),
            Territory: z
              .literal('UnitedKingdom')
              .meta({ description: "The employers' territory" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(EmployerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerId: t.procedure.input(z.object({ EmployerId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchEmployerEmployerId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        Employer: z
          .object({
            Address: z
              .object({
                Address1: z.string().meta({ description: "The addresss' line 1" }).exactOptional(),
                Address2: z.string().meta({ description: "The addresss' line 2" }).exactOptional(),
                Address3: z.string().meta({ description: "The addresss' line 3" }).exactOptional(),
                Address4: z.string().meta({ description: "The addresss' line 4" }).exactOptional(),
                Country: z.string().meta({ description: "The addresss' country" }).exactOptional(),
                Postcode: z
                  .string()
                  .meta({ description: "The addresss' postcode" })
                  .exactOptional(),
              })
              .meta({ description: "The employers' address" })
              .exactOptional(),
            ApprenticeshipLevyAllowance: z
              .number()
              .meta({ description: "The employers' apprenticeship levy allowance" })
              .exactOptional(),
            AutoEnrolment: z
              .object({
                Pension: z
                  .object({
                    '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
                    '@rel': z
                      .string()
                      .meta({ description: "The links' target type" })
                      .exactOptional(),
                    '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
                  })
                  .meta({ description: "The employer auto enrolments' pension" })
                  .exactOptional(),
                PostponementDate: z.iso
                  .date()
                  .meta({ description: "The employer auto enrolments' postponement date" })
                  .exactOptional(),
                PrimaryAddress: z
                  .object({
                    Address1: z
                      .string()
                      .meta({ description: "The addresss' line 1" })
                      .exactOptional(),
                    Address2: z
                      .string()
                      .meta({ description: "The addresss' line 2" })
                      .exactOptional(),
                    Address3: z
                      .string()
                      .meta({ description: "The addresss' line 3" })
                      .exactOptional(),
                    Address4: z
                      .string()
                      .meta({ description: "The addresss' line 4" })
                      .exactOptional(),
                    Country: z
                      .string()
                      .meta({ description: "The addresss' country" })
                      .exactOptional(),
                    Postcode: z
                      .string()
                      .meta({ description: "The addresss' postcode" })
                      .exactOptional(),
                  })
                  .meta({ description: "The employer auto enrolments' primary address" })
                  .exactOptional(),
                PrimaryEmail: z
                  .string()
                  .meta({ description: "The employer auto enrolments' primary email" })
                  .exactOptional(),
                PrimaryFirstName: z
                  .string()
                  .meta({ description: "The employer auto enrolments' primary first name" })
                  .exactOptional(),
                PrimaryJobTitle: z
                  .string()
                  .meta({ description: "The employer auto enrolments' primary job title" })
                  .exactOptional(),
                PrimaryLastName: z
                  .string()
                  .meta({ description: "The employer auto enrolments' primary last name" })
                  .exactOptional(),
                PrimaryTelephone: z
                  .string()
                  .meta({ description: "The employer auto enrolments' primary telephone" })
                  .exactOptional(),
                ReEnrolmentDayOffset: z
                  .int32()
                  .meta({ description: "The employer auto enrolments' re enrolment day offset" })
                  .exactOptional(),
                ReEnrolmentMonthOffset: z
                  .int32()
                  .meta({ description: "The employer auto enrolments' re enrolment month offset" })
                  .exactOptional(),
                RecentOptOutReEnrolmentExcluded: z
                  .boolean()
                  .meta({
                    description:
                      "The employer auto enrolments' recent opt out re enrolment excluded",
                  })
                  .exactOptional(),
                SecondaryAddress: z
                  .object({
                    Address1: z
                      .string()
                      .meta({ description: "The addresss' line 1" })
                      .exactOptional(),
                    Address2: z
                      .string()
                      .meta({ description: "The addresss' line 2" })
                      .exactOptional(),
                    Address3: z
                      .string()
                      .meta({ description: "The addresss' line 3" })
                      .exactOptional(),
                    Address4: z
                      .string()
                      .meta({ description: "The addresss' line 4" })
                      .exactOptional(),
                    Country: z
                      .string()
                      .meta({ description: "The addresss' country" })
                      .exactOptional(),
                    Postcode: z
                      .string()
                      .meta({ description: "The addresss' postcode" })
                      .exactOptional(),
                  })
                  .meta({ description: "The employer auto enrolments' secondary address" })
                  .exactOptional(),
                SecondaryEmail: z
                  .string()
                  .meta({ description: "The employer auto enrolments' secondary email" })
                  .exactOptional(),
                SecondaryFirstName: z
                  .string()
                  .meta({ description: "The employer auto enrolments' secondary first name" })
                  .exactOptional(),
                SecondaryJobTitle: z
                  .string()
                  .meta({ description: "The employer auto enrolments' secondary job title" })
                  .exactOptional(),
                SecondaryLastName: z
                  .string()
                  .meta({ description: "The employer auto enrolments' secondary last name" })
                  .exactOptional(),
                SecondaryTelephone: z
                  .string()
                  .meta({ description: "The employer auto enrolments' secondary telephone" })
                  .exactOptional(),
                StagingDate: z.iso
                  .date()
                  .meta({ description: "The employer auto enrolments' staging date" })
                  .exactOptional(),
              })
              .meta({ description: "The employers' auto enrolment" })
              .exactOptional(),
            BacsServiceUserNumber: z
              .string()
              .meta({ description: "The employers' bacs service user number" })
              .exactOptional(),
            BankAccount: z
              .object({
                AccountName: z
                  .string()
                  .meta({ description: "The bank accounts' account name" })
                  .exactOptional(),
                AccountNumber: z
                  .string()
                  .meta({ description: "The bank accounts' account number" })
                  .exactOptional(),
                BranchName: z
                  .string()
                  .meta({ description: "The bank accounts' branch name" })
                  .exactOptional(),
                Reference: z
                  .string()
                  .meta({ description: "The bank accounts' reference" })
                  .exactOptional(),
                SortCode: z
                  .string()
                  .meta({ description: "The bank accounts' sort code" })
                  .exactOptional(),
              })
              .meta({ description: "The employers' bank account" })
              .exactOptional(),
            CalculateApprenticeshipLevy: z
              .boolean()
              .meta({ description: "The employers' calculate apprenticeship levy" })
              .exactOptional(),
            ClaimEmploymentAllowance: z
              .boolean()
              .meta({ description: "The employers' claim employment allowance" })
              .exactOptional(),
            ClaimSmallEmployerRelief: z
              .boolean()
              .meta({ description: "The employers' claim small employer relief" })
              .exactOptional(),
            EffectiveDate: z.iso
              .date()
              .meta({ description: "The employers' effective date" })
              .exactOptional(),
            HmrcSettings: z
              .object({
                AccountingOfficeRef: z
                  .string()
                  .meta({ description: "The hmrc settingss' accounting office ref" })
                  .exactOptional(),
                COTAXRef: z
                  .string()
                  .meta({ description: "The hmrc settingss' c o t a x ref" })
                  .exactOptional(),
                ContactEmail: z
                  .string()
                  .meta({ description: "The hmrc settingss' contact email" })
                  .exactOptional(),
                ContactFax: z
                  .string()
                  .meta({ description: "The hmrc settingss' contact fax" })
                  .exactOptional(),
                ContactFirstName: z
                  .string()
                  .meta({ description: "The hmrc settingss' contact first name" })
                  .exactOptional(),
                ContactLastName: z
                  .string()
                  .meta({ description: "The hmrc settingss' contact last name" })
                  .exactOptional(),
                ContactTelephone: z
                  .string()
                  .meta({ description: "The hmrc settingss' contact telephone" })
                  .exactOptional(),
                EmploymentAllowanceOverride: z
                  .number()
                  .meta({ description: "The hmrc settingss' employment allowance override" })
                  .exactOptional(),
                Password: z
                  .string()
                  .meta({ description: "The hmrc settingss' password" })
                  .exactOptional(),
                SAUTR: z
                  .string()
                  .meta({ description: "The hmrc settingss' s a u t r" })
                  .exactOptional(),
                Sender: z
                  .enum([
                    'Employer',
                    'Individual',
                    'Company',
                    'Agent',
                    'Bureau',
                    'Partnership',
                    'Trust',
                    'Government',
                    'ActingInCapacity',
                    'Other',
                  ])
                  .meta({ description: "The hmrc settingss' sender" })
                  .exactOptional(),
                SenderId: z
                  .string()
                  .meta({ description: "The hmrc settingss' sender id" })
                  .exactOptional(),
                StateAidSector: z
                  .enum([
                    'Agriculture',
                    'FisheriesAquaculture',
                    'RoadTransport',
                    'Industrial',
                    'NotApplicable',
                  ])
                  .meta({ description: "The hmrc settingss' state aid sector" })
                  .exactOptional(),
                TaxOfficeNumber: z
                  .string()
                  .meta({ description: "The hmrc settingss' tax office number" })
                  .exactOptional(),
                TaxOfficeReference: z
                  .string()
                  .meta({ description: "The hmrc settingss' tax office reference" })
                  .exactOptional(),
              })
              .meta({ description: "The employers' hmrc settings" })
              .exactOptional(),
            MetaData: z
              .object({})
              .meta({ description: "The employers' meta data" })
              .exactOptional(),
            Name: z.string().meta({ description: "The employers' name" }).exactOptional(),
            NextRevisionDate: z.iso
              .date()
              .meta({ description: "The employers' next revision date" })
              .exactOptional(),
            Region: z
              .enum(['NotSet', 'England', 'Scotland', 'Wales'])
              .meta({ description: "The employers' region" })
              .exactOptional(),
            Revision: z.int32().meta({ description: "The employers' revision" }).exactOptional(),
            RuleExclusions: z
              .enum([
                'None',
                'NiMissingPayInstructionRule',
                'TaxMissingPayInstructionRule',
                'TaxCodeUpliftRule',
                'NiSetExpectedLetterRule',
                'NiDateOfBirthChangeRetrospectiveCRule',
                'NiDefermentStatusChangeRule',
                'NiEndContractedOutTransferRule',
                'PaymentAfterLeavingTaxCodeRule',
                'LeaverEndInstructionsRule',
                'P45StudentLoanInstructionRule',
                'P45TaxInstructionRule',
                'P45YtdTaxRule',
                'YtdInstructionRule',
                'TaxCodeRegionChangeRule',
                'AutoEnrolmentStatusChangeRule',
                'EmployeeDeceasedRule',
                'BenefitInstructionAutoEndRule',
              ])
              .meta({ description: "The employers' rule exclusions" })
              .exactOptional(),
            Territory: z
              .literal('UnitedKingdom')
              .meta({ description: "The employers' territory" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(EmployerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisLineTypeCisLineTypeId: t.procedure
    .input(z.object({ EmployerId: z.string(), CisLineTypeId: z.string() }))
    .output(CisLineTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdCisLineTypeCisLineTypeId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        CisLineTypeId: z.string(),
        CisLineType: z
          .object({
            Description: z
              .string()
              .meta({ description: "The cis line types' description" })
              .exactOptional(),
            LineType: z
              .string()
              .meta({ description: "The cis line types' line type" })
              .exactOptional(),
            NominalCode: z
              .object({
                '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
                '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
                '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
              })
              .meta({ description: "The cis line types' nominal code" })
              .exactOptional(),
            TaxTreatment: z
              .enum(['Taxable', 'NonTaxable', 'Notional', 'Materials'])
              .meta({ description: "The cis line types' tax treatment" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(CisLineTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdCisLineTypeCisLineTypeId: t.procedure
    .input(z.object({ EmployerId: z.string(), CisLineTypeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), CisLineTypeId: z.string(), TagId: z.string() }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), CisLineTypeId: z.string(), TagId: z.string() }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), CisLineTypeId: z.string(), TagId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisLineTypeCisLineTypeIdTags: t.procedure
    .input(z.object({ EmployerId: z.string(), CisLineTypeId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisLineTypes: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdCisLineTypes: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        CisLineType: z
          .object({
            Description: z
              .string()
              .meta({ description: "The cis line types' description" })
              .exactOptional(),
            LineType: z
              .string()
              .meta({ description: "The cis line types' line type" })
              .exactOptional(),
            NominalCode: z
              .object({
                '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
                '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
                '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
              })
              .meta({ description: "The cis line types' nominal code" })
              .exactOptional(),
            TaxTreatment: z
              .enum(['Taxable', 'NonTaxable', 'Notional', 'Materials'])
              .meta({ description: "The cis line types' tax treatment" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisLineTypesTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), TagId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisLineTypesTags: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisTransactionCisTransactionId: t.procedure
    .input(z.object({ EmployerId: z.string(), CisTransactionId: z.string() }))
    .output(CisTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdCisTransactionCisTransactionId: t.procedure
    .input(z.object({ EmployerId: z.string(), CisTransactionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisTransactions: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdDpsMessageDpsMessageId: t.procedure
    .input(z.object({ EmployerId: z.string(), DpsMessageId: z.string() }))
    .output(DpsMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdDpsMessageDpsMessageId: t.procedure
    .input(z.object({ EmployerId: z.string(), DpsMessageId: z.string() }))
    .output(DpsMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdDpsMessageDpsMessageId: t.procedure
    .input(z.object({ EmployerId: z.string(), DpsMessageId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdDpsMessageDpsMessageId: t.procedure
    .input(z.object({ EmployerId: z.string(), DpsMessageId: z.string() }))
    .output(DpsMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdDpsMessages: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdDpsMessages: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeId: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() }))
    .output(EmployeeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdEmployeeEmployeeId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        EmployeeId: z.string(),
        Employee: z
          .object({
            AEAssessmentOverride: z
              .enum([
                'None',
                'OptOut',
                'OptIn',
                'VoluntaryJoiner',
                'ContractualPension',
                'CeasedMembership',
                'Leaver',
                'Excluded',
              ])
              .meta({ description: "The employees' a e assessment override" })
              .exactOptional(),
            AEAssessmentOverrideDate: z.iso
              .date()
              .meta({ description: "The employees' a e assessment override date" })
              .exactOptional(),
            AEExclusionReasonCode: z
              .enum([
                'OtherNotKnown',
                'NotAWorker',
                'NotUKWorker',
                'TemporaryUKWorker',
                'OutsideAgeRange',
                'SingleEmployeeDirector',
                'CeasedMembershipWithin12Months',
                'CeasedMembershipBeyond12Months',
                'WorkerWULSWithin12Month',
                'WorkerWULSBeyond12Month',
                'WorkerInNoticePeriod',
                'WorkerTaxProtection',
              ])
              .meta({ description: "The employees' a e exclusion reason code" })
              .exactOptional(),
            AEPostponementDate: z.iso
              .date()
              .meta({ description: "The employees' a e postponement date" })
              .exactOptional(),
            Address: z
              .object({
                Address1: z.string().meta({ description: "The addresss' line 1" }).exactOptional(),
                Address2: z.string().meta({ description: "The addresss' line 2" }).exactOptional(),
                Address3: z.string().meta({ description: "The addresss' line 3" }).exactOptional(),
                Address4: z.string().meta({ description: "The addresss' line 4" }).exactOptional(),
                Country: z.string().meta({ description: "The addresss' country" }).exactOptional(),
                Postcode: z
                  .string()
                  .meta({ description: "The addresss' postcode" })
                  .exactOptional(),
              })
              .meta({ description: "The employees' address" })
              .exactOptional(),
            BankAccount: z
              .object({
                AccountName: z
                  .string()
                  .meta({ description: "The bank accounts' account name" })
                  .exactOptional(),
                AccountNumber: z
                  .string()
                  .meta({ description: "The bank accounts' account number" })
                  .exactOptional(),
                BranchName: z
                  .string()
                  .meta({ description: "The bank accounts' branch name" })
                  .exactOptional(),
                Reference: z
                  .string()
                  .meta({ description: "The bank accounts' reference" })
                  .exactOptional(),
                SortCode: z
                  .string()
                  .meta({ description: "The bank accounts' sort code" })
                  .exactOptional(),
              })
              .meta({ description: "The employees' bank account" })
              .exactOptional(),
            Code: z.string().meta({ description: "The employees' code" }).exactOptional(),
            DateOfBirth: z.iso
              .date()
              .meta({ description: "The employees' date of birth" })
              .exactOptional(),
            Deactivated: z
              .boolean()
              .meta({ description: "The employees' deactivated" })
              .exactOptional(),
            DirectorshipAppointmentDate: z.iso
              .date()
              .meta({ description: "The employees' directorship appointment date" })
              .exactOptional(),
            EEACitizen: z
              .boolean()
              .meta({ description: "The employees' e e a citizen" })
              .exactOptional(),
            EPM6: z.boolean().meta({ description: "The employees' e p m6" }).exactOptional(),
            EffectiveDate: z.iso
              .date()
              .meta({ description: "The employees' effective date" })
              .exactOptional(),
            EmployeePartner: z
              .object({
                FirstName: z
                  .string()
                  .meta({ description: "The employee partners' first name" })
                  .exactOptional(),
                Initials: z
                  .string()
                  .meta({ description: "The employee partners' initials" })
                  .exactOptional(),
                LastName: z
                  .string()
                  .meta({ description: "The employee partners' last name" })
                  .exactOptional(),
                MiddleName: z
                  .string()
                  .meta({ description: "The employee partners' middle name" })
                  .exactOptional(),
                NiNumber: z
                  .string()
                  .meta({ description: "The employee partners' ni number" })
                  .exactOptional(),
              })
              .meta({ description: "The employees' employee partner" })
              .exactOptional(),
            FirstName: z
              .string()
              .meta({ description: "The employees' the first name" })
              .exactOptional(),
            Gender: z
              .enum(['Unknown', 'Male', 'Female'])
              .meta({ description: "The employees' gender" })
              .exactOptional(),
            HoursPerWeek: z
              .number()
              .meta({ description: "The employees' hours per week" })
              .exactOptional(),
            Initials: z.string().meta({ description: "The employees' initials" }).exactOptional(),
            IrregularEmployment: z
              .boolean()
              .meta({ description: "The employees' irregular employment" })
              .exactOptional(),
            IsAgencyWorker: z
              .boolean()
              .meta({ description: "The employees' is agency worker" })
              .exactOptional(),
            LastName: z.string().meta({ description: "The employees' last name" }).exactOptional(),
            LeaverReason: z
              .enum([
                'Resigned',
                'Dismissed',
                'Redundant',
                'Retired',
                'Deceased',
                'LegalCustody',
                'Other',
              ])
              .meta({ description: "The employees' leaver reason" })
              .exactOptional(),
            LeavingDate: z.iso
              .date()
              .meta({ description: "The employees' leaving date" })
              .exactOptional(),
            MaritalStatus: z
              .enum(['NotSet', 'Single', 'Married', 'Divorced', 'Widowed'])
              .meta({ description: "The employees' marital status" })
              .exactOptional(),
            MetaData: z
              .object({})
              .meta({ description: "The employees' meta data" })
              .exactOptional(),
            MiddleName: z
              .string()
              .meta({ description: "The employees' middle name" })
              .exactOptional(),
            NextRevisionDate: z.iso
              .date()
              .meta({ description: "The employees' next revision date" })
              .exactOptional(),
            NiNumber: z.string().meta({ description: "The employees' ni number" }).exactOptional(),
            NicLiability: z
              .enum([
                'HasOtherJob',
                'IsFemaleEntitledToReducedRate',
                'IsNotLiable',
                'IsContractedOut',
                'IsFullyLiable',
                'IsApprentice',
                'LeaverBeyond6Weeks',
                'PaymentAfterLeavingIrregular',
                'IsFreePortWorker',
                'IsNotLiableForEmployerNi',
              ])
              .meta({ description: "The employees' nic liability" })
              .exactOptional(),
            OffPayrollWorker: z
              .boolean()
              .meta({ description: "The employees' off payroll worker" })
              .exactOptional(),
            OnStrike: z.boolean().meta({ description: "The employees' on strike" }).exactOptional(),
            P45IssuedDate: z.iso
              .date()
              .meta({ description: "The employees' p45 issued date" })
              .exactOptional(),
            PassportNumber: z
              .string()
              .meta({ description: "The employees' passport number" })
              .exactOptional(),
            PaySchedule: z
              .object({
                '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
                '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
                '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
              })
              .meta({ description: "The employees' pay schedule" })
              .exactOptional(),
            PaymentMethod: z
              .enum(['NotSet', 'Cash', 'Cheque', 'BACS', 'FasterPayments', 'Other'])
              .meta({ description: "The employees' payment method" })
              .exactOptional(),
            PaymentToANonIndividual: z
              .boolean()
              .meta({ description: "The employees' payment to a non individual" })
              .exactOptional(),
            Region: z
              .enum(['NotSet', 'England', 'Scotland', 'Wales'])
              .meta({ description: "The employees' region" })
              .exactOptional(),
            Revision: z.int32().meta({ description: "The employees' revision" }).exactOptional(),
            RuleExclusions: z
              .enum([
                'None',
                'NiMissingPayInstructionRule',
                'TaxMissingPayInstructionRule',
                'TaxCodeUpliftRule',
                'NiSetExpectedLetterRule',
                'NiDateOfBirthChangeRetrospectiveCRule',
                'NiDefermentStatusChangeRule',
                'NiEndContractedOutTransferRule',
                'PaymentAfterLeavingTaxCodeRule',
                'LeaverEndInstructionsRule',
                'P45StudentLoanInstructionRule',
                'P45TaxInstructionRule',
                'P45YtdTaxRule',
                'YtdInstructionRule',
                'TaxCodeRegionChangeRule',
                'AutoEnrolmentStatusChangeRule',
                'EmployeeDeceasedRule',
                'BenefitInstructionAutoEndRule',
              ])
              .meta({ description: "The employees' rule exclusions" })
              .exactOptional(),
            Seconded: z
              .enum(['NotSet', 'Stay183DaysOrMore', 'StayLessThan183Days', 'InOutUk'])
              .meta({ description: "The employees' seconded" })
              .exactOptional(),
            StartDate: z.iso
              .date()
              .meta({ description: "The employees' start date" })
              .exactOptional(),
            StarterDeclaration: z
              .enum(['PreviouslyReported', 'A', 'B', 'C'])
              .meta({ description: "The employees' starter declaration" })
              .exactOptional(),
            Territory: z
              .literal('UnitedKingdom')
              .meta({ description: "The employees' territory" })
              .exactOptional(),
            Title: z.string().meta({ description: "The employees' title" }).exactOptional(),
            VeteranPeriodStartDate: z.iso
              .date()
              .meta({ description: "The employees' veteran period start date" })
              .exactOptional(),
            WorkingWeek: z
              .enum([
                'None',
                'Monday',
                'Tuesday',
                'Wednesday',
                'Thursday',
                'Friday',
                'AllWeekDays',
                'Saturday',
                'Sunday',
                'AllDays',
              ])
              .meta({ description: "The employees' working week" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(EmployeeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeId: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdEmployeeEmployeeId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        EmployeeId: z.string(),
        Employee: z
          .object({
            AEAssessmentOverride: z
              .enum([
                'None',
                'OptOut',
                'OptIn',
                'VoluntaryJoiner',
                'ContractualPension',
                'CeasedMembership',
                'Leaver',
                'Excluded',
              ])
              .meta({ description: "The employees' a e assessment override" })
              .exactOptional(),
            AEAssessmentOverrideDate: z.iso
              .date()
              .meta({ description: "The employees' a e assessment override date" })
              .exactOptional(),
            AEExclusionReasonCode: z
              .enum([
                'OtherNotKnown',
                'NotAWorker',
                'NotUKWorker',
                'TemporaryUKWorker',
                'OutsideAgeRange',
                'SingleEmployeeDirector',
                'CeasedMembershipWithin12Months',
                'CeasedMembershipBeyond12Months',
                'WorkerWULSWithin12Month',
                'WorkerWULSBeyond12Month',
                'WorkerInNoticePeriod',
                'WorkerTaxProtection',
              ])
              .meta({ description: "The employees' a e exclusion reason code" })
              .exactOptional(),
            AEPostponementDate: z.iso
              .date()
              .meta({ description: "The employees' a e postponement date" })
              .exactOptional(),
            Address: z
              .object({
                Address1: z.string().meta({ description: "The addresss' line 1" }).exactOptional(),
                Address2: z.string().meta({ description: "The addresss' line 2" }).exactOptional(),
                Address3: z.string().meta({ description: "The addresss' line 3" }).exactOptional(),
                Address4: z.string().meta({ description: "The addresss' line 4" }).exactOptional(),
                Country: z.string().meta({ description: "The addresss' country" }).exactOptional(),
                Postcode: z
                  .string()
                  .meta({ description: "The addresss' postcode" })
                  .exactOptional(),
              })
              .meta({ description: "The employees' address" })
              .exactOptional(),
            BankAccount: z
              .object({
                AccountName: z
                  .string()
                  .meta({ description: "The bank accounts' account name" })
                  .exactOptional(),
                AccountNumber: z
                  .string()
                  .meta({ description: "The bank accounts' account number" })
                  .exactOptional(),
                BranchName: z
                  .string()
                  .meta({ description: "The bank accounts' branch name" })
                  .exactOptional(),
                Reference: z
                  .string()
                  .meta({ description: "The bank accounts' reference" })
                  .exactOptional(),
                SortCode: z
                  .string()
                  .meta({ description: "The bank accounts' sort code" })
                  .exactOptional(),
              })
              .meta({ description: "The employees' bank account" })
              .exactOptional(),
            Code: z.string().meta({ description: "The employees' code" }).exactOptional(),
            DateOfBirth: z.iso
              .date()
              .meta({ description: "The employees' date of birth" })
              .exactOptional(),
            Deactivated: z
              .boolean()
              .meta({ description: "The employees' deactivated" })
              .exactOptional(),
            DirectorshipAppointmentDate: z.iso
              .date()
              .meta({ description: "The employees' directorship appointment date" })
              .exactOptional(),
            EEACitizen: z
              .boolean()
              .meta({ description: "The employees' e e a citizen" })
              .exactOptional(),
            EPM6: z.boolean().meta({ description: "The employees' e p m6" }).exactOptional(),
            EffectiveDate: z.iso
              .date()
              .meta({ description: "The employees' effective date" })
              .exactOptional(),
            EmployeePartner: z
              .object({
                FirstName: z
                  .string()
                  .meta({ description: "The employee partners' first name" })
                  .exactOptional(),
                Initials: z
                  .string()
                  .meta({ description: "The employee partners' initials" })
                  .exactOptional(),
                LastName: z
                  .string()
                  .meta({ description: "The employee partners' last name" })
                  .exactOptional(),
                MiddleName: z
                  .string()
                  .meta({ description: "The employee partners' middle name" })
                  .exactOptional(),
                NiNumber: z
                  .string()
                  .meta({ description: "The employee partners' ni number" })
                  .exactOptional(),
              })
              .meta({ description: "The employees' employee partner" })
              .exactOptional(),
            FirstName: z
              .string()
              .meta({ description: "The employees' the first name" })
              .exactOptional(),
            Gender: z
              .enum(['Unknown', 'Male', 'Female'])
              .meta({ description: "The employees' gender" })
              .exactOptional(),
            HoursPerWeek: z
              .number()
              .meta({ description: "The employees' hours per week" })
              .exactOptional(),
            Initials: z.string().meta({ description: "The employees' initials" }).exactOptional(),
            IrregularEmployment: z
              .boolean()
              .meta({ description: "The employees' irregular employment" })
              .exactOptional(),
            IsAgencyWorker: z
              .boolean()
              .meta({ description: "The employees' is agency worker" })
              .exactOptional(),
            LastName: z.string().meta({ description: "The employees' last name" }).exactOptional(),
            LeaverReason: z
              .enum([
                'Resigned',
                'Dismissed',
                'Redundant',
                'Retired',
                'Deceased',
                'LegalCustody',
                'Other',
              ])
              .meta({ description: "The employees' leaver reason" })
              .exactOptional(),
            LeavingDate: z.iso
              .date()
              .meta({ description: "The employees' leaving date" })
              .exactOptional(),
            MaritalStatus: z
              .enum(['NotSet', 'Single', 'Married', 'Divorced', 'Widowed'])
              .meta({ description: "The employees' marital status" })
              .exactOptional(),
            MetaData: z
              .object({})
              .meta({ description: "The employees' meta data" })
              .exactOptional(),
            MiddleName: z
              .string()
              .meta({ description: "The employees' middle name" })
              .exactOptional(),
            NextRevisionDate: z.iso
              .date()
              .meta({ description: "The employees' next revision date" })
              .exactOptional(),
            NiNumber: z.string().meta({ description: "The employees' ni number" }).exactOptional(),
            NicLiability: z
              .enum([
                'HasOtherJob',
                'IsFemaleEntitledToReducedRate',
                'IsNotLiable',
                'IsContractedOut',
                'IsFullyLiable',
                'IsApprentice',
                'LeaverBeyond6Weeks',
                'PaymentAfterLeavingIrregular',
                'IsFreePortWorker',
                'IsNotLiableForEmployerNi',
              ])
              .meta({ description: "The employees' nic liability" })
              .exactOptional(),
            OffPayrollWorker: z
              .boolean()
              .meta({ description: "The employees' off payroll worker" })
              .exactOptional(),
            OnStrike: z.boolean().meta({ description: "The employees' on strike" }).exactOptional(),
            P45IssuedDate: z.iso
              .date()
              .meta({ description: "The employees' p45 issued date" })
              .exactOptional(),
            PassportNumber: z
              .string()
              .meta({ description: "The employees' passport number" })
              .exactOptional(),
            PaySchedule: z
              .object({
                '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
                '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
                '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
              })
              .meta({ description: "The employees' pay schedule" })
              .exactOptional(),
            PaymentMethod: z
              .enum(['NotSet', 'Cash', 'Cheque', 'BACS', 'FasterPayments', 'Other'])
              .meta({ description: "The employees' payment method" })
              .exactOptional(),
            PaymentToANonIndividual: z
              .boolean()
              .meta({ description: "The employees' payment to a non individual" })
              .exactOptional(),
            Region: z
              .enum(['NotSet', 'England', 'Scotland', 'Wales'])
              .meta({ description: "The employees' region" })
              .exactOptional(),
            Revision: z.int32().meta({ description: "The employees' revision" }).exactOptional(),
            RuleExclusions: z
              .enum([
                'None',
                'NiMissingPayInstructionRule',
                'TaxMissingPayInstructionRule',
                'TaxCodeUpliftRule',
                'NiSetExpectedLetterRule',
                'NiDateOfBirthChangeRetrospectiveCRule',
                'NiDefermentStatusChangeRule',
                'NiEndContractedOutTransferRule',
                'PaymentAfterLeavingTaxCodeRule',
                'LeaverEndInstructionsRule',
                'P45StudentLoanInstructionRule',
                'P45TaxInstructionRule',
                'P45YtdTaxRule',
                'YtdInstructionRule',
                'TaxCodeRegionChangeRule',
                'AutoEnrolmentStatusChangeRule',
                'EmployeeDeceasedRule',
                'BenefitInstructionAutoEndRule',
              ])
              .meta({ description: "The employees' rule exclusions" })
              .exactOptional(),
            Seconded: z
              .enum(['NotSet', 'Stay183DaysOrMore', 'StayLessThan183Days', 'InOutUk'])
              .meta({ description: "The employees' seconded" })
              .exactOptional(),
            StartDate: z.iso
              .date()
              .meta({ description: "The employees' start date" })
              .exactOptional(),
            StarterDeclaration: z
              .enum(['PreviouslyReported', 'A', 'B', 'C'])
              .meta({ description: "The employees' starter declaration" })
              .exactOptional(),
            Territory: z
              .literal('UnitedKingdom')
              .meta({ description: "The employees' territory" })
              .exactOptional(),
            Title: z.string().meta({ description: "The employees' title" }).exactOptional(),
            VeteranPeriodStartDate: z.iso
              .date()
              .meta({ description: "The employees' veteran period start date" })
              .exactOptional(),
            WorkingWeek: z
              .enum([
                'None',
                'Monday',
                'Tuesday',
                'Wednesday',
                'Thursday',
                'Friday',
                'AllWeekDays',
                'Saturday',
                'Sunday',
                'AllDays',
              ])
              .meta({ description: "The employees' working week" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(EmployeeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdAEAssessmentAEAssessmentId: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string(), AEAssessmentId: z.string() }))
    .output(AEAssessmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdEmployeeEmployeeIdAEAssessmentAEAssessmentId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        EmployeeId: z.string(),
        AEAssessmentId: z.string(),
        AEAssessment: z
          .object({
            Age: z.int32().meta({ description: "The a e assessments' age" }).exactOptional(),
            AssessmentCode: z
              .enum(['Excluded', 'EligibleJobHolder', 'NonEligibleJobHolder', 'EntitledWorker'])
              .meta({ description: "The a e assessments' assessment code" })
              .exactOptional(),
            AssessmentDate: z.iso
              .date()
              .meta({ description: "The a e assessments' assessment date" })
              .exactOptional(),
            AssessmentEvent: z
              .enum([
                'NonEnrolmentEvent',
                'AutomaticEnrolment',
                'OptIn',
                'VoluntaryJoiner',
                'ContractualEnrolment',
              ])
              .meta({ description: "The a e assessments' assessment event" })
              .exactOptional(),
            AssessmentOverride: z
              .enum([
                'None',
                'OptOut',
                'OptIn',
                'VoluntaryJoiner',
                'ContractualPension',
                'CeasedMembership',
                'Leaver',
                'Excluded',
              ])
              .meta({ description: "The a e assessments' assessment override" })
              .exactOptional(),
            AssessmentResult: z
              .enum(['Inconclusive', 'NoChange', 'Enrol', 'Exit'])
              .meta({ description: "The a e assessments' assessment result" })
              .exactOptional(),
            IsMemberOfAlternativePensionScheme: z
              .boolean()
              .meta({ description: "The a e assessments' is member of alternative pension scheme" })
              .exactOptional(),
            OptOutWindowEndDate: z.iso
              .date()
              .meta({ description: "The a e assessments' opt out window end date" })
              .exactOptional(),
            QualifyingEarnings: z
              .number()
              .meta({ description: "The a e assessments' qualifying earnings" })
              .exactOptional(),
            ReenrolmentDate: z.iso
              .date()
              .meta({ description: "The a e assessments' reenrolment date" })
              .exactOptional(),
            StatePensionAge: z
              .int32()
              .meta({ description: "The a e assessments' state pension age" })
              .exactOptional(),
            StatePensionDate: z.iso
              .date()
              .meta({ description: "The a e assessments' state pension date" })
              .exactOptional(),
            TaxPeriod: z
              .int32()
              .meta({ description: "The a e assessments' tax period" })
              .exactOptional(),
            TaxYear: z
              .int32()
              .meta({ description: "The a e assessments' tax year" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(AEAssessmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdAEAssessmentAEAssessmentId: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string(), AEAssessmentId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdAEAssessments: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdEmployeeEmployeeIdAEAssessments: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        EmployeeId: z.string(),
        AEAssessment: z
          .object({
            Age: z.int32().meta({ description: "The a e assessments' age" }).exactOptional(),
            AssessmentCode: z
              .enum(['Excluded', 'EligibleJobHolder', 'NonEligibleJobHolder', 'EntitledWorker'])
              .meta({ description: "The a e assessments' assessment code" })
              .exactOptional(),
            AssessmentDate: z.iso
              .date()
              .meta({ description: "The a e assessments' assessment date" })
              .exactOptional(),
            AssessmentEvent: z
              .enum([
                'NonEnrolmentEvent',
                'AutomaticEnrolment',
                'OptIn',
                'VoluntaryJoiner',
                'ContractualEnrolment',
              ])
              .meta({ description: "The a e assessments' assessment event" })
              .exactOptional(),
            AssessmentOverride: z
              .enum([
                'None',
                'OptOut',
                'OptIn',
                'VoluntaryJoiner',
                'ContractualPension',
                'CeasedMembership',
                'Leaver',
                'Excluded',
              ])
              .meta({ description: "The a e assessments' assessment override" })
              .exactOptional(),
            AssessmentResult: z
              .enum(['Inconclusive', 'NoChange', 'Enrol', 'Exit'])
              .meta({ description: "The a e assessments' assessment result" })
              .exactOptional(),
            IsMemberOfAlternativePensionScheme: z
              .boolean()
              .meta({ description: "The a e assessments' is member of alternative pension scheme" })
              .exactOptional(),
            OptOutWindowEndDate: z.iso
              .date()
              .meta({ description: "The a e assessments' opt out window end date" })
              .exactOptional(),
            QualifyingEarnings: z
              .number()
              .meta({ description: "The a e assessments' qualifying earnings" })
              .exactOptional(),
            ReenrolmentDate: z.iso
              .date()
              .meta({ description: "The a e assessments' reenrolment date" })
              .exactOptional(),
            StatePensionAge: z
              .int32()
              .meta({ description: "The a e assessments' state pension age" })
              .exactOptional(),
            StatePensionDate: z.iso
              .date()
              .meta({ description: "The a e assessments' state pension date" })
              .exactOptional(),
            TaxPeriod: z
              .int32()
              .meta({ description: "The a e assessments' tax period" })
              .exactOptional(),
            TaxYear: z
              .int32()
              .meta({ description: "The a e assessments' tax year" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdCommentaries: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdCommentaryCommentaryId: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string(), CommentaryId: z.string() }))
    .output(CommentarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdJournalLines: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionId: t.procedure
    .input(
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), PayInstructionId: z.string() }),
    )
    .output(PayInstructionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        EmployeeId: z.string(),
        PayInstructionId: z.string(),
        PayInstruction: z
          .object({
            Description: z
              .string()
              .meta({ description: "The pay instructions' description" })
              .exactOptional(),
            EndDate: z.iso
              .date()
              .meta({ description: "The pay instructions' end date" })
              .exactOptional(),
            PayLineTag: z
              .string()
              .meta({ description: "The pay instructions' pay line tag" })
              .exactOptional(),
            StartDate: z.iso
              .date()
              .meta({ description: "The pay instructions' start date" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(PayInstructionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionId: t.procedure
    .input(
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), PayInstructionId: z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        EmployeeId: z.string(),
        PayInstructionId: z.string(),
        PayInstruction: z
          .object({
            Description: z
              .string()
              .meta({ description: "The pay instructions' description" })
              .exactOptional(),
            EndDate: z.iso
              .date()
              .meta({ description: "The pay instructions' end date" })
              .exactOptional(),
            PayLineTag: z
              .string()
              .meta({ description: "The pay instructions' pay line tag" })
              .exactOptional(),
            StartDate: z.iso
              .date()
              .meta({ description: "The pay instructions' start date" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(PayInstructionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagTagId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        EmployeeId: z.string(),
        PayInstructionId: z.string(),
        TagId: z.string(),
      }),
    )
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagTagId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        EmployeeId: z.string(),
        PayInstructionId: z.string(),
        TagId: z.string(),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagTagId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        EmployeeId: z.string(),
        PayInstructionId: z.string(),
        TagId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTags: t.procedure
    .input(
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), PayInstructionId: z.string() }),
    )
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructions: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdEmployeeEmployeeIdPayInstructions: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        EmployeeId: z.string(),
        PayInstruction: z
          .object({
            Description: z
              .string()
              .meta({ description: "The pay instructions' description" })
              .exactOptional(),
            EndDate: z.iso
              .date()
              .meta({ description: "The pay instructions' end date" })
              .exactOptional(),
            PayLineTag: z
              .string()
              .meta({ description: "The pay instructions' pay line tag" })
              .exactOptional(),
            StartDate: z.iso
              .date()
              .meta({ description: "The pay instructions' start date" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructionsTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string(), TagId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructionsTags: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineId: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string(), PayLineId: z.string() }))
    .output(PayLineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagTagId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        EmployeeId: z.string(),
        PayLineId: z.string(),
        TagId: z.string(),
      }),
    )
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagTagId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        EmployeeId: z.string(),
        PayLineId: z.string(),
        TagId: z.string(),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagTagId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        EmployeeId: z.string(),
        PayLineId: z.string(),
        TagId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTags: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string(), PayLineId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayLines: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayLinesTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string(), TagId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayLinesTags: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayRuns: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdRevisionRevisionNumber: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string(), RevisionNumber: z.string() }))
    .output(EmployeeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdRevisionRevisionNumber: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string(), RevisionNumber: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdRevisionRevisionNumberSummary: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string(), RevisionNumber: z.string() }))
    .output(EmployeeSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdRevisions: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdRevisionsSummary: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdSecretSecretId: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string(), SecretId: z.string() }))
    .output(EmployeeSecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdEmployeeEmployeeIdSecretSecretId: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string(), SecretId: z.string() }))
    .output(EmployeeSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdSecretSecretId: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string(), SecretId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdSecrets: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdEmployeeEmployeeIdSecrets: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() }))
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdSummary: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() }))
    .output(EmployeeSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string(), TagId: z.string() }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdEmployeeEmployeeIdTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string(), TagId: z.string() }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string(), TagId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdTagTagIdEffectiveDate: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        EmployeeId: z.string(),
        TagId: z.string(),
        EffectiveDate: z.iso.date(),
      }),
    )
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdTags: t.procedure
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdTagsEffectiveDate: t.procedure
    .input(
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), EffectiveDate: z.iso.date() }),
    )
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdEffectiveDate: t.procedure
    .input(
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), EffectiveDate: z.iso.date() }),
    )
    .output(EmployeeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdEffectiveDate: t.procedure
    .input(
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), EffectiveDate: z.iso.date() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdEffectiveDateSummary: t.procedure
    .input(
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), EffectiveDate: z.iso.date() }),
    )
    .output(EmployeeSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployees: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdEmployees: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        Employee: z
          .object({
            AEAssessmentOverride: z
              .enum([
                'None',
                'OptOut',
                'OptIn',
                'VoluntaryJoiner',
                'ContractualPension',
                'CeasedMembership',
                'Leaver',
                'Excluded',
              ])
              .meta({ description: "The employees' a e assessment override" })
              .exactOptional(),
            AEAssessmentOverrideDate: z.iso
              .date()
              .meta({ description: "The employees' a e assessment override date" })
              .exactOptional(),
            AEExclusionReasonCode: z
              .enum([
                'OtherNotKnown',
                'NotAWorker',
                'NotUKWorker',
                'TemporaryUKWorker',
                'OutsideAgeRange',
                'SingleEmployeeDirector',
                'CeasedMembershipWithin12Months',
                'CeasedMembershipBeyond12Months',
                'WorkerWULSWithin12Month',
                'WorkerWULSBeyond12Month',
                'WorkerInNoticePeriod',
                'WorkerTaxProtection',
              ])
              .meta({ description: "The employees' a e exclusion reason code" })
              .exactOptional(),
            AEPostponementDate: z.iso
              .date()
              .meta({ description: "The employees' a e postponement date" })
              .exactOptional(),
            Address: z
              .object({
                Address1: z.string().meta({ description: "The addresss' line 1" }).exactOptional(),
                Address2: z.string().meta({ description: "The addresss' line 2" }).exactOptional(),
                Address3: z.string().meta({ description: "The addresss' line 3" }).exactOptional(),
                Address4: z.string().meta({ description: "The addresss' line 4" }).exactOptional(),
                Country: z.string().meta({ description: "The addresss' country" }).exactOptional(),
                Postcode: z
                  .string()
                  .meta({ description: "The addresss' postcode" })
                  .exactOptional(),
              })
              .meta({ description: "The employees' address" })
              .exactOptional(),
            BankAccount: z
              .object({
                AccountName: z
                  .string()
                  .meta({ description: "The bank accounts' account name" })
                  .exactOptional(),
                AccountNumber: z
                  .string()
                  .meta({ description: "The bank accounts' account number" })
                  .exactOptional(),
                BranchName: z
                  .string()
                  .meta({ description: "The bank accounts' branch name" })
                  .exactOptional(),
                Reference: z
                  .string()
                  .meta({ description: "The bank accounts' reference" })
                  .exactOptional(),
                SortCode: z
                  .string()
                  .meta({ description: "The bank accounts' sort code" })
                  .exactOptional(),
              })
              .meta({ description: "The employees' bank account" })
              .exactOptional(),
            Code: z.string().meta({ description: "The employees' code" }).exactOptional(),
            DateOfBirth: z.iso
              .date()
              .meta({ description: "The employees' date of birth" })
              .exactOptional(),
            Deactivated: z
              .boolean()
              .meta({ description: "The employees' deactivated" })
              .exactOptional(),
            DirectorshipAppointmentDate: z.iso
              .date()
              .meta({ description: "The employees' directorship appointment date" })
              .exactOptional(),
            EEACitizen: z
              .boolean()
              .meta({ description: "The employees' e e a citizen" })
              .exactOptional(),
            EPM6: z.boolean().meta({ description: "The employees' e p m6" }).exactOptional(),
            EffectiveDate: z.iso
              .date()
              .meta({ description: "The employees' effective date" })
              .exactOptional(),
            EmployeePartner: z
              .object({
                FirstName: z
                  .string()
                  .meta({ description: "The employee partners' first name" })
                  .exactOptional(),
                Initials: z
                  .string()
                  .meta({ description: "The employee partners' initials" })
                  .exactOptional(),
                LastName: z
                  .string()
                  .meta({ description: "The employee partners' last name" })
                  .exactOptional(),
                MiddleName: z
                  .string()
                  .meta({ description: "The employee partners' middle name" })
                  .exactOptional(),
                NiNumber: z
                  .string()
                  .meta({ description: "The employee partners' ni number" })
                  .exactOptional(),
              })
              .meta({ description: "The employees' employee partner" })
              .exactOptional(),
            FirstName: z
              .string()
              .meta({ description: "The employees' the first name" })
              .exactOptional(),
            Gender: z
              .enum(['Unknown', 'Male', 'Female'])
              .meta({ description: "The employees' gender" })
              .exactOptional(),
            HoursPerWeek: z
              .number()
              .meta({ description: "The employees' hours per week" })
              .exactOptional(),
            Initials: z.string().meta({ description: "The employees' initials" }).exactOptional(),
            IrregularEmployment: z
              .boolean()
              .meta({ description: "The employees' irregular employment" })
              .exactOptional(),
            IsAgencyWorker: z
              .boolean()
              .meta({ description: "The employees' is agency worker" })
              .exactOptional(),
            LastName: z.string().meta({ description: "The employees' last name" }).exactOptional(),
            LeaverReason: z
              .enum([
                'Resigned',
                'Dismissed',
                'Redundant',
                'Retired',
                'Deceased',
                'LegalCustody',
                'Other',
              ])
              .meta({ description: "The employees' leaver reason" })
              .exactOptional(),
            LeavingDate: z.iso
              .date()
              .meta({ description: "The employees' leaving date" })
              .exactOptional(),
            MaritalStatus: z
              .enum(['NotSet', 'Single', 'Married', 'Divorced', 'Widowed'])
              .meta({ description: "The employees' marital status" })
              .exactOptional(),
            MetaData: z
              .object({})
              .meta({ description: "The employees' meta data" })
              .exactOptional(),
            MiddleName: z
              .string()
              .meta({ description: "The employees' middle name" })
              .exactOptional(),
            NextRevisionDate: z.iso
              .date()
              .meta({ description: "The employees' next revision date" })
              .exactOptional(),
            NiNumber: z.string().meta({ description: "The employees' ni number" }).exactOptional(),
            NicLiability: z
              .enum([
                'HasOtherJob',
                'IsFemaleEntitledToReducedRate',
                'IsNotLiable',
                'IsContractedOut',
                'IsFullyLiable',
                'IsApprentice',
                'LeaverBeyond6Weeks',
                'PaymentAfterLeavingIrregular',
                'IsFreePortWorker',
                'IsNotLiableForEmployerNi',
              ])
              .meta({ description: "The employees' nic liability" })
              .exactOptional(),
            OffPayrollWorker: z
              .boolean()
              .meta({ description: "The employees' off payroll worker" })
              .exactOptional(),
            OnStrike: z.boolean().meta({ description: "The employees' on strike" }).exactOptional(),
            P45IssuedDate: z.iso
              .date()
              .meta({ description: "The employees' p45 issued date" })
              .exactOptional(),
            PassportNumber: z
              .string()
              .meta({ description: "The employees' passport number" })
              .exactOptional(),
            PaySchedule: z
              .object({
                '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
                '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
                '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
              })
              .meta({ description: "The employees' pay schedule" })
              .exactOptional(),
            PaymentMethod: z
              .enum(['NotSet', 'Cash', 'Cheque', 'BACS', 'FasterPayments', 'Other'])
              .meta({ description: "The employees' payment method" })
              .exactOptional(),
            PaymentToANonIndividual: z
              .boolean()
              .meta({ description: "The employees' payment to a non individual" })
              .exactOptional(),
            Region: z
              .enum(['NotSet', 'England', 'Scotland', 'Wales'])
              .meta({ description: "The employees' region" })
              .exactOptional(),
            Revision: z.int32().meta({ description: "The employees' revision" }).exactOptional(),
            RuleExclusions: z
              .enum([
                'None',
                'NiMissingPayInstructionRule',
                'TaxMissingPayInstructionRule',
                'TaxCodeUpliftRule',
                'NiSetExpectedLetterRule',
                'NiDateOfBirthChangeRetrospectiveCRule',
                'NiDefermentStatusChangeRule',
                'NiEndContractedOutTransferRule',
                'PaymentAfterLeavingTaxCodeRule',
                'LeaverEndInstructionsRule',
                'P45StudentLoanInstructionRule',
                'P45TaxInstructionRule',
                'P45YtdTaxRule',
                'YtdInstructionRule',
                'TaxCodeRegionChangeRule',
                'AutoEnrolmentStatusChangeRule',
                'EmployeeDeceasedRule',
                'BenefitInstructionAutoEndRule',
              ])
              .meta({ description: "The employees' rule exclusions" })
              .exactOptional(),
            Seconded: z
              .enum(['NotSet', 'Stay183DaysOrMore', 'StayLessThan183Days', 'InOutUk'])
              .meta({ description: "The employees' seconded" })
              .exactOptional(),
            StartDate: z.iso
              .date()
              .meta({ description: "The employees' start date" })
              .exactOptional(),
            StarterDeclaration: z
              .enum(['PreviouslyReported', 'A', 'B', 'C'])
              .meta({ description: "The employees' starter declaration" })
              .exactOptional(),
            Territory: z
              .literal('UnitedKingdom')
              .meta({ description: "The employees' territory" })
              .exactOptional(),
            Title: z.string().meta({ description: "The employees' title" }).exactOptional(),
            VeteranPeriodStartDate: z.iso
              .date()
              .meta({ description: "The employees' veteran period start date" })
              .exactOptional(),
            WorkingWeek: z
              .enum([
                'None',
                'Monday',
                'Tuesday',
                'Wednesday',
                'Thursday',
                'Friday',
                'AllWeekDays',
                'Saturday',
                'Sunday',
                'AllDays',
              ])
              .meta({ description: "The employees' working week" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeesSummary: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeesTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), TagId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeesTags: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeesEffectiveDate: t.procedure
    .input(z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeesEffectiveDateSummary: t.procedure
    .input(z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeId: t.procedure
    .input(z.object({ EmployerId: z.string(), HolidaySchemeId: z.string() }))
    .output(HolidaySchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdHolidaySchemeHolidaySchemeId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        HolidaySchemeId: z.string(),
        HolidayScheme: z
          .object({
            AccrualPayCodes: z
              .object({ PayCode: z.array(z.string()).exactOptional() })
              .meta({ description: "The holiday schemes' accrual pay codes" })
              .exactOptional(),
            AllowExceedAnnualEntitlement: z
              .boolean()
              .meta({ description: "The holiday schemes' allow exceed annual entitlement" })
              .exactOptional(),
            AllowNegativeBalance: z
              .boolean()
              .meta({ description: "The holiday schemes' allow negative balance" })
              .exactOptional(),
            AnnualEntitlementWeeks: z
              .number()
              .meta({ description: "The holiday schemes' annual entitlement weeks" })
              .exactOptional(),
            BankHolidayInclusive: z
              .boolean()
              .meta({ description: "The holiday schemes' bank holiday inclusive" })
              .exactOptional(),
            Code: z.string().meta({ description: "The holiday schemes' code" }).exactOptional(),
            EffectiveDate: z.iso
              .date()
              .meta({ description: "The holiday schemes' effective date" })
              .exactOptional(),
            MaxCarryOverDays: z
              .number()
              .meta({ description: "The holiday schemes' max carry over days" })
              .exactOptional(),
            NextRevisionDate: z.iso
              .date()
              .meta({ description: "The holiday schemes' next revision date" })
              .exactOptional(),
            OffsetPayment: z
              .boolean()
              .meta({ description: "The holiday schemes' offset payment" })
              .exactOptional(),
            Revision: z
              .int32()
              .meta({ description: "The holiday schemes' revision" })
              .exactOptional(),
            SchemeCeasedDate: z.iso
              .date()
              .meta({ description: "The holiday schemes' scheme ceased date" })
              .exactOptional(),
            SchemeKey: z
              .string()
              .meta({ description: "The holiday schemes' scheme key" })
              .exactOptional(),
            SchemeName: z
              .string()
              .meta({ description: "The holiday schemes' scheme name" })
              .exactOptional(),
            YearStartDay: z
              .int32()
              .meta({ description: "The holiday schemes' year start day" })
              .exactOptional(),
            YearStartMonth: z
              .int32()
              .meta({ description: "The holiday schemes' year start month" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(HolidaySchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdHolidaySchemeHolidaySchemeId: t.procedure
    .input(z.object({ EmployerId: z.string(), HolidaySchemeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdHolidaySchemeHolidaySchemeId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        HolidaySchemeId: z.string(),
        HolidayScheme: z
          .object({
            AccrualPayCodes: z
              .object({ PayCode: z.array(z.string()).exactOptional() })
              .meta({ description: "The holiday schemes' accrual pay codes" })
              .exactOptional(),
            AllowExceedAnnualEntitlement: z
              .boolean()
              .meta({ description: "The holiday schemes' allow exceed annual entitlement" })
              .exactOptional(),
            AllowNegativeBalance: z
              .boolean()
              .meta({ description: "The holiday schemes' allow negative balance" })
              .exactOptional(),
            AnnualEntitlementWeeks: z
              .number()
              .meta({ description: "The holiday schemes' annual entitlement weeks" })
              .exactOptional(),
            BankHolidayInclusive: z
              .boolean()
              .meta({ description: "The holiday schemes' bank holiday inclusive" })
              .exactOptional(),
            Code: z.string().meta({ description: "The holiday schemes' code" }).exactOptional(),
            EffectiveDate: z.iso
              .date()
              .meta({ description: "The holiday schemes' effective date" })
              .exactOptional(),
            MaxCarryOverDays: z
              .number()
              .meta({ description: "The holiday schemes' max carry over days" })
              .exactOptional(),
            NextRevisionDate: z.iso
              .date()
              .meta({ description: "The holiday schemes' next revision date" })
              .exactOptional(),
            OffsetPayment: z
              .boolean()
              .meta({ description: "The holiday schemes' offset payment" })
              .exactOptional(),
            Revision: z
              .int32()
              .meta({ description: "The holiday schemes' revision" })
              .exactOptional(),
            SchemeCeasedDate: z.iso
              .date()
              .meta({ description: "The holiday schemes' scheme ceased date" })
              .exactOptional(),
            SchemeKey: z
              .string()
              .meta({ description: "The holiday schemes' scheme key" })
              .exactOptional(),
            SchemeName: z
              .string()
              .meta({ description: "The holiday schemes' scheme name" })
              .exactOptional(),
            YearStartDay: z
              .int32()
              .meta({ description: "The holiday schemes' year start day" })
              .exactOptional(),
            YearStartMonth: z
              .int32()
              .meta({ description: "The holiday schemes' year start month" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(HolidaySchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdRevisionRevisionNumber: t.procedure
    .input(
      z.object({ EmployerId: z.string(), HolidaySchemeId: z.string(), RevisionNumber: z.string() }),
    )
    .output(HolidaySchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdRevisionRevisionNumber: t.procedure
    .input(
      z.object({ EmployerId: z.string(), HolidaySchemeId: z.string(), RevisionNumber: z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdRevisions: t.procedure
    .input(z.object({ EmployerId: z.string(), HolidaySchemeId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), HolidaySchemeId: z.string(), TagId: z.string() }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), HolidaySchemeId: z.string(), TagId: z.string() }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), HolidaySchemeId: z.string(), TagId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagIdEffectiveDate: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        HolidaySchemeId: z.string(),
        TagId: z.string(),
        EffectiveDate: z.iso.date(),
      }),
    )
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTags: t.procedure
    .input(z.object({ EmployerId: z.string(), HolidaySchemeId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagsEffectiveDate: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        HolidaySchemeId: z.string(),
        EffectiveDate: z.iso.date(),
      }),
    )
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdEffectiveDate: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        HolidaySchemeId: z.string(),
        EffectiveDate: z.iso.date(),
      }),
    )
    .output(HolidaySchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdEffectiveDate: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        HolidaySchemeId: z.string(),
        EffectiveDate: z.iso.date(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemes: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdHolidaySchemes: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        HolidayScheme: z
          .object({
            AccrualPayCodes: z
              .object({ PayCode: z.array(z.string()).exactOptional() })
              .meta({ description: "The holiday schemes' accrual pay codes" })
              .exactOptional(),
            AllowExceedAnnualEntitlement: z
              .boolean()
              .meta({ description: "The holiday schemes' allow exceed annual entitlement" })
              .exactOptional(),
            AllowNegativeBalance: z
              .boolean()
              .meta({ description: "The holiday schemes' allow negative balance" })
              .exactOptional(),
            AnnualEntitlementWeeks: z
              .number()
              .meta({ description: "The holiday schemes' annual entitlement weeks" })
              .exactOptional(),
            BankHolidayInclusive: z
              .boolean()
              .meta({ description: "The holiday schemes' bank holiday inclusive" })
              .exactOptional(),
            Code: z.string().meta({ description: "The holiday schemes' code" }).exactOptional(),
            EffectiveDate: z.iso
              .date()
              .meta({ description: "The holiday schemes' effective date" })
              .exactOptional(),
            MaxCarryOverDays: z
              .number()
              .meta({ description: "The holiday schemes' max carry over days" })
              .exactOptional(),
            NextRevisionDate: z.iso
              .date()
              .meta({ description: "The holiday schemes' next revision date" })
              .exactOptional(),
            OffsetPayment: z
              .boolean()
              .meta({ description: "The holiday schemes' offset payment" })
              .exactOptional(),
            Revision: z
              .int32()
              .meta({ description: "The holiday schemes' revision" })
              .exactOptional(),
            SchemeCeasedDate: z.iso
              .date()
              .meta({ description: "The holiday schemes' scheme ceased date" })
              .exactOptional(),
            SchemeKey: z
              .string()
              .meta({ description: "The holiday schemes' scheme key" })
              .exactOptional(),
            SchemeName: z
              .string()
              .meta({ description: "The holiday schemes' scheme name" })
              .exactOptional(),
            YearStartDay: z
              .int32()
              .meta({ description: "The holiday schemes' year start day" })
              .exactOptional(),
            YearStartMonth: z
              .int32()
              .meta({ description: "The holiday schemes' year start month" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemesTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), TagId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemesTags: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemesEffectiveDate: t.procedure
    .input(z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalInstructionJournalInstructionId: t.procedure
    .input(z.object({ EmployerId: z.string(), JournalInstructionId: z.string() }))
    .output(JournalInstructionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdJournalInstructionJournalInstructionId: t.procedure
    .input(z.object({ EmployerId: z.string(), JournalInstructionId: z.string() }))
    .output(JournalInstructionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdJournalInstructionJournalInstructionId: t.procedure
    .input(z.object({ EmployerId: z.string(), JournalInstructionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalInstructions: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdJournalInstructions: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalLineJournalLineId: t.procedure
    .input(z.object({ EmployerId: z.string(), JournalLineId: z.string() }))
    .output(JournalLineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalLineJournalLineIdTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), JournalLineId: z.string(), TagId: z.string() }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdJournalLineJournalLineIdTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), JournalLineId: z.string(), TagId: z.string() }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdJournalLineJournalLineIdTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), JournalLineId: z.string(), TagId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalLineJournalLineIdTags: t.procedure
    .input(z.object({ EmployerId: z.string(), JournalLineId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalLines: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalLinesTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), TagId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalLinesTags: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdNominalCodeNominalCodeId: t.procedure
    .input(z.object({ EmployerId: z.string(), NominalCodeId: z.string() }))
    .output(NominalCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdNominalCodeNominalCodeId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        NominalCodeId: z.string(),
        NominalCode: z
          .object({
            Description: z
              .string()
              .meta({ description: "The nominal codes' description" })
              .exactOptional(),
            Key: z.string().meta({ description: "The nominal codes' key" }).exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(NominalCodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdNominalCodeNominalCodeId: t.procedure
    .input(z.object({ EmployerId: z.string(), NominalCodeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdNominalCodeNominalCodeIdPayCodes: t.procedure
    .input(z.object({ EmployerId: z.string(), NominalCodeId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdNominalCodes: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdNominalCodes: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        NominalCode: z
          .object({
            Description: z
              .string()
              .meta({ description: "The nominal codes' description" })
              .exactOptional(),
            Key: z.string().meta({ description: "The nominal codes' key" }).exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodePayCodeId: t.procedure
    .input(z.object({ EmployerId: z.string(), PayCodeId: z.string() }))
    .output(PayCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdPayCodePayCodeId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        PayCodeId: z.string(),
        PayCode: z
          .object({
            Benefit: z.boolean().meta({ description: "The pay codes' benefit" }).exactOptional(),
            Code: z.string().meta({ description: "The pay codes' code" }).exactOptional(),
            Description: z
              .string()
              .meta({ description: "The pay codes' description" })
              .exactOptional(),
            EffectiveDate: z.iso
              .date()
              .meta({ description: "The pay codes' effective date" })
              .exactOptional(),
            MetaData: z
              .object({})
              .meta({ description: "The pay codes' meta data" })
              .exactOptional(),
            NextRevisionDate: z.iso
              .date()
              .meta({ description: "The pay codes' next revision date" })
              .exactOptional(),
            Niable: z.boolean().meta({ description: "The pay codes' niable" }).exactOptional(),
            NominalCode: z
              .object({
                '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
                '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
                '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
              })
              .meta({ description: "The pay codes' nominal code" })
              .exactOptional(),
            NonArrestable: z
              .boolean()
              .meta({ description: "The pay codes' non arrestable" })
              .exactOptional(),
            Notional: z.boolean().meta({ description: "The pay codes' notional" }).exactOptional(),
            Readonly: z.boolean().meta({ description: "The pay codes' readonly" }).exactOptional(),
            Region: z
              .enum(['NotSet', 'England', 'Scotland', 'Wales'])
              .meta({ description: "The pay codes' region" })
              .exactOptional(),
            Revision: z.int32().meta({ description: "The pay codes' revision" }).exactOptional(),
            Taxable: z.boolean().meta({ description: "The pay codes' taxable" }).exactOptional(),
            Territory: z
              .literal('UnitedKingdom')
              .meta({ description: "The pay codes' territory" })
              .exactOptional(),
            Type: z
              .enum(['NotSet', 'Payment', 'Deduction'])
              .meta({ description: "The pay codes' type" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(PayCodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPayCodePayCodeId: t.procedure
    .input(z.object({ EmployerId: z.string(), PayCodeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdPayCodePayCodeId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        PayCodeId: z.string(),
        PayCode: z
          .object({
            Benefit: z.boolean().meta({ description: "The pay codes' benefit" }).exactOptional(),
            Code: z.string().meta({ description: "The pay codes' code" }).exactOptional(),
            Description: z
              .string()
              .meta({ description: "The pay codes' description" })
              .exactOptional(),
            EffectiveDate: z.iso
              .date()
              .meta({ description: "The pay codes' effective date" })
              .exactOptional(),
            MetaData: z
              .object({})
              .meta({ description: "The pay codes' meta data" })
              .exactOptional(),
            NextRevisionDate: z.iso
              .date()
              .meta({ description: "The pay codes' next revision date" })
              .exactOptional(),
            Niable: z.boolean().meta({ description: "The pay codes' niable" }).exactOptional(),
            NominalCode: z
              .object({
                '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
                '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
                '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
              })
              .meta({ description: "The pay codes' nominal code" })
              .exactOptional(),
            NonArrestable: z
              .boolean()
              .meta({ description: "The pay codes' non arrestable" })
              .exactOptional(),
            Notional: z.boolean().meta({ description: "The pay codes' notional" }).exactOptional(),
            Readonly: z.boolean().meta({ description: "The pay codes' readonly" }).exactOptional(),
            Region: z
              .enum(['NotSet', 'England', 'Scotland', 'Wales'])
              .meta({ description: "The pay codes' region" })
              .exactOptional(),
            Revision: z.int32().meta({ description: "The pay codes' revision" }).exactOptional(),
            Taxable: z.boolean().meta({ description: "The pay codes' taxable" }).exactOptional(),
            Territory: z
              .literal('UnitedKingdom')
              .meta({ description: "The pay codes' territory" })
              .exactOptional(),
            Type: z
              .enum(['NotSet', 'Payment', 'Deduction'])
              .meta({ description: "The pay codes' type" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(PayCodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodePayCodeIdRevisionRevisionNumber: t.procedure
    .input(z.object({ EmployerId: z.string(), PayCodeId: z.string(), RevisionNumber: z.string() }))
    .output(PayCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPayCodePayCodeIdRevisionRevisionNumber: t.procedure
    .input(z.object({ EmployerId: z.string(), PayCodeId: z.string(), RevisionNumber: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodePayCodeIdRevisions: t.procedure
    .input(z.object({ EmployerId: z.string(), PayCodeId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodePayCodeIdTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), PayCodeId: z.string(), TagId: z.string() }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdPayCodePayCodeIdTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), PayCodeId: z.string(), TagId: z.string() }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPayCodePayCodeIdTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), PayCodeId: z.string(), TagId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodePayCodeIdTags: t.procedure
    .input(z.object({ EmployerId: z.string(), PayCodeId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodePayCodeIdEffectiveDate: t.procedure
    .input(z.object({ EmployerId: z.string(), PayCodeId: z.string(), EffectiveDate: z.iso.date() }))
    .output(PayCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPayCodePayCodeIdEffectiveDate: t.procedure
    .input(z.object({ EmployerId: z.string(), PayCodeId: z.string(), EffectiveDate: z.iso.date() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodes: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdPayCodes: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        PayCode: z
          .object({
            Benefit: z.boolean().meta({ description: "The pay codes' benefit" }).exactOptional(),
            Code: z.string().meta({ description: "The pay codes' code" }).exactOptional(),
            Description: z
              .string()
              .meta({ description: "The pay codes' description" })
              .exactOptional(),
            EffectiveDate: z.iso
              .date()
              .meta({ description: "The pay codes' effective date" })
              .exactOptional(),
            MetaData: z
              .object({})
              .meta({ description: "The pay codes' meta data" })
              .exactOptional(),
            NextRevisionDate: z.iso
              .date()
              .meta({ description: "The pay codes' next revision date" })
              .exactOptional(),
            Niable: z.boolean().meta({ description: "The pay codes' niable" }).exactOptional(),
            NominalCode: z
              .object({
                '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
                '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
                '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
              })
              .meta({ description: "The pay codes' nominal code" })
              .exactOptional(),
            NonArrestable: z
              .boolean()
              .meta({ description: "The pay codes' non arrestable" })
              .exactOptional(),
            Notional: z.boolean().meta({ description: "The pay codes' notional" }).exactOptional(),
            Readonly: z.boolean().meta({ description: "The pay codes' readonly" }).exactOptional(),
            Region: z
              .enum(['NotSet', 'England', 'Scotland', 'Wales'])
              .meta({ description: "The pay codes' region" })
              .exactOptional(),
            Revision: z.int32().meta({ description: "The pay codes' revision" }).exactOptional(),
            Taxable: z.boolean().meta({ description: "The pay codes' taxable" }).exactOptional(),
            Territory: z
              .literal('UnitedKingdom')
              .meta({ description: "The pay codes' territory" })
              .exactOptional(),
            Type: z
              .enum(['NotSet', 'Payment', 'Deduction'])
              .meta({ description: "The pay codes' type" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodesTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), TagId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodesTags: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodesEffectiveDate: t.procedure
    .input(z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleId: t.procedure
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string() }))
    .output(PayScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdPaySchedulePayScheduleId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        PayScheduleId: z.string(),
        PaySchedule: z
          .object({
            MetaData: z
              .object({})
              .meta({ description: "The pay schedules' meta data" })
              .exactOptional(),
            Name: z.string().meta({ description: "The pay schedules' name" }).exactOptional(),
            PayFrequency: z
              .enum(['Weekly', 'Monthly', 'TwoWeekly', 'FourWeekly', 'Yearly'])
              .meta({ description: "The pay schedules' pay frequency" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(PayScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPaySchedulePayScheduleId: t.procedure
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdEmployees: t.procedure
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdEmployeesEffectiveDate: t.procedure
    .input(
      z.object({ EmployerId: z.string(), PayScheduleId: z.string(), EffectiveDate: z.iso.date() }),
    )
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunId: t.procedure
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }))
    .output(PayRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunId: t.procedure
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdAEAssessments: t.procedure
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdCommentaries: t.procedure
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdEmployeeEmployeeId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        PayScheduleId: z.string(),
        PayRunId: z.string(),
        EmployeeId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdEmployeeEmployeeIdCommentary:
    t.procedure
      .input(
        z.object({
          EmployerId: z.string(),
          PayScheduleId: z.string(),
          PayRunId: z.string(),
          EmployeeId: z.string(),
        }),
      )
      .output(CommentarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdEmployees: t.procedure
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdJournalLines: t.procedure
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdPayLines: t.procedure
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdReportLines: t.procedure
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagTagId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        PayScheduleId: z.string(),
        PayRunId: z.string(),
        TagId: z.string(),
      }),
    )
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagTagId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        PayScheduleId: z.string(),
        PayRunId: z.string(),
        TagId: z.string(),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagTagId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        PayScheduleId: z.string(),
        PayRunId: z.string(),
        TagId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTags: t.procedure
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRuns: t.procedure
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunsTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string(), TagId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunsTags: t.procedure
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string(), TagId: z.string() }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdPaySchedulePayScheduleIdTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string(), TagId: z.string() }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPaySchedulePayScheduleIdTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string(), TagId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdTags: t.procedure
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedules: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdPaySchedules: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        PaySchedule: z
          .object({
            MetaData: z
              .object({})
              .meta({ description: "The pay schedules' meta data" })
              .exactOptional(),
            Name: z.string().meta({ description: "The pay schedules' name" }).exactOptional(),
            PayFrequency: z
              .enum(['Weekly', 'Monthly', 'TwoWeekly', 'FourWeekly', 'Yearly'])
              .meta({ description: "The pay schedules' pay frequency" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulesTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), TagId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulesTags: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPensionPensionId: t.procedure
    .input(z.object({ EmployerId: z.string(), PensionId: z.string() }))
    .output(PensionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdPensionPensionId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        PensionId: z.string(),
        Pension: z
          .object({
            AECompatible: z
              .boolean()
              .meta({ description: "The pensions' a e compatible" })
              .exactOptional(),
            Certification: z
              .enum(['NotSet', 'Set1', 'Set2', 'Set3'])
              .meta({ description: "The pensions' certification" })
              .exactOptional(),
            Code: z.string().meta({ description: "The pensions' code" }).exactOptional(),
            ContributionDeductionDay: z
              .int32()
              .meta({ description: "The pensions' contribution deduction day" })
              .exactOptional(),
            EffectiveDate: z.iso
              .date()
              .meta({ description: "The pensions' effective date" })
              .exactOptional(),
            EmployeeContributionCash: z
              .number()
              .meta({ description: "The pensions' employee contribution cash" })
              .exactOptional(),
            EmployeeContributionPercent: z
              .number()
              .meta({ description: "The pensions' employee contribution percent" })
              .exactOptional(),
            EmployerContributionCash: z
              .number()
              .meta({ description: "The pensions' employer contribution cash" })
              .exactOptional(),
            EmployerContributionPercent: z
              .number()
              .meta({ description: "The pensions' employer contribution percent" })
              .exactOptional(),
            EmployerNiSaving: z
              .boolean()
              .meta({ description: "The pensions' employer ni saving" })
              .exactOptional(),
            EmployerNiSavingPercentage: z
              .number()
              .meta({ description: "The pensions' employer ni saving percentage" })
              .exactOptional(),
            Group: z.string().meta({ description: "The pensions' group" }).exactOptional(),
            LowerThreshold: z
              .number()
              .meta({ description: "The pensions' lower threshold" })
              .exactOptional(),
            MetaData: z.object({}).meta({ description: "The pensions' meta data" }).exactOptional(),
            NextRevisionDate: z.iso
              .date()
              .meta({ description: "The pensions' next revision date" })
              .exactOptional(),
            PensionablePayCodes: z
              .object({ PayCode: z.array(z.string()).exactOptional() })
              .meta({ description: "The pensions' pensionable pay codes" })
              .exactOptional(),
            ProRataMethod: z
              .enum([
                'NotSet',
                'Annual260Days',
                'Annual365Days',
                'AnnualQualifyingDays',
                'DaysPerCalendarMonth',
                'DaysPerTaxPeriod',
                'WorkingDaysPerCalendarMonth',
                'WeekDaysPerCalendarMonth',
              ])
              .meta({ description: "The pensions' pro rata method" })
              .exactOptional(),
            ProviderEmployerRef: z
              .string()
              .meta({ description: "The pensions' provider employer ref" })
              .exactOptional(),
            ProviderName: z
              .string()
              .meta({ description: "The pensions' provider name" })
              .exactOptional(),
            QualifyingPayCodes: z
              .object({ PayCode: z.array(z.string()).exactOptional() })
              .meta({ description: "The pensions' qualifying pay codes" })
              .exactOptional(),
            RasRoundingOverride: z
              .enum([
                'NotSet',
                'PennyUp',
                'PennyDown',
                'Bankers',
                'FiveUp',
                'FiveDown',
                'Floor',
                'Ceiling',
              ])
              .meta({ description: "The pensions' ras rounding override" })
              .exactOptional(),
            Revision: z.int32().meta({ description: "The pensions' revision" }).exactOptional(),
            RoundingOption: z
              .enum([
                'NotSet',
                'PennyUp',
                'PennyDown',
                'Bankers',
                'FiveUp',
                'FiveDown',
                'Floor',
                'Ceiling',
              ])
              .meta({ description: "The pensions' rounding option" })
              .exactOptional(),
            SalarySacrifice: z
              .boolean()
              .meta({ description: "The pensions' salary sacrifice" })
              .exactOptional(),
            SchemeName: z
              .string()
              .meta({ description: "The pensions' scheme name" })
              .exactOptional(),
            SubGroup: z.string().meta({ description: "The pensions' sub group" }).exactOptional(),
            TaxationMethod: z
              .enum(['NotSet', 'NetBased', 'ReliefAtSource', 'TaxReliefExcluded'])
              .meta({ description: "The pensions' taxation method" })
              .exactOptional(),
            UpperThreshold: z
              .number()
              .meta({ description: "The pensions' upper threshold" })
              .exactOptional(),
            UseAEThresholds: z
              .boolean()
              .meta({ description: "The pensions' use a e thresholds" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(PensionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPensionPensionId: t.procedure
    .input(z.object({ EmployerId: z.string(), PensionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdPensionPensionId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        PensionId: z.string(),
        Pension: z
          .object({
            AECompatible: z
              .boolean()
              .meta({ description: "The pensions' a e compatible" })
              .exactOptional(),
            Certification: z
              .enum(['NotSet', 'Set1', 'Set2', 'Set3'])
              .meta({ description: "The pensions' certification" })
              .exactOptional(),
            Code: z.string().meta({ description: "The pensions' code" }).exactOptional(),
            ContributionDeductionDay: z
              .int32()
              .meta({ description: "The pensions' contribution deduction day" })
              .exactOptional(),
            EffectiveDate: z.iso
              .date()
              .meta({ description: "The pensions' effective date" })
              .exactOptional(),
            EmployeeContributionCash: z
              .number()
              .meta({ description: "The pensions' employee contribution cash" })
              .exactOptional(),
            EmployeeContributionPercent: z
              .number()
              .meta({ description: "The pensions' employee contribution percent" })
              .exactOptional(),
            EmployerContributionCash: z
              .number()
              .meta({ description: "The pensions' employer contribution cash" })
              .exactOptional(),
            EmployerContributionPercent: z
              .number()
              .meta({ description: "The pensions' employer contribution percent" })
              .exactOptional(),
            EmployerNiSaving: z
              .boolean()
              .meta({ description: "The pensions' employer ni saving" })
              .exactOptional(),
            EmployerNiSavingPercentage: z
              .number()
              .meta({ description: "The pensions' employer ni saving percentage" })
              .exactOptional(),
            Group: z.string().meta({ description: "The pensions' group" }).exactOptional(),
            LowerThreshold: z
              .number()
              .meta({ description: "The pensions' lower threshold" })
              .exactOptional(),
            MetaData: z.object({}).meta({ description: "The pensions' meta data" }).exactOptional(),
            NextRevisionDate: z.iso
              .date()
              .meta({ description: "The pensions' next revision date" })
              .exactOptional(),
            PensionablePayCodes: z
              .object({ PayCode: z.array(z.string()).exactOptional() })
              .meta({ description: "The pensions' pensionable pay codes" })
              .exactOptional(),
            ProRataMethod: z
              .enum([
                'NotSet',
                'Annual260Days',
                'Annual365Days',
                'AnnualQualifyingDays',
                'DaysPerCalendarMonth',
                'DaysPerTaxPeriod',
                'WorkingDaysPerCalendarMonth',
                'WeekDaysPerCalendarMonth',
              ])
              .meta({ description: "The pensions' pro rata method" })
              .exactOptional(),
            ProviderEmployerRef: z
              .string()
              .meta({ description: "The pensions' provider employer ref" })
              .exactOptional(),
            ProviderName: z
              .string()
              .meta({ description: "The pensions' provider name" })
              .exactOptional(),
            QualifyingPayCodes: z
              .object({ PayCode: z.array(z.string()).exactOptional() })
              .meta({ description: "The pensions' qualifying pay codes" })
              .exactOptional(),
            RasRoundingOverride: z
              .enum([
                'NotSet',
                'PennyUp',
                'PennyDown',
                'Bankers',
                'FiveUp',
                'FiveDown',
                'Floor',
                'Ceiling',
              ])
              .meta({ description: "The pensions' ras rounding override" })
              .exactOptional(),
            Revision: z.int32().meta({ description: "The pensions' revision" }).exactOptional(),
            RoundingOption: z
              .enum([
                'NotSet',
                'PennyUp',
                'PennyDown',
                'Bankers',
                'FiveUp',
                'FiveDown',
                'Floor',
                'Ceiling',
              ])
              .meta({ description: "The pensions' rounding option" })
              .exactOptional(),
            SalarySacrifice: z
              .boolean()
              .meta({ description: "The pensions' salary sacrifice" })
              .exactOptional(),
            SchemeName: z
              .string()
              .meta({ description: "The pensions' scheme name" })
              .exactOptional(),
            SubGroup: z.string().meta({ description: "The pensions' sub group" }).exactOptional(),
            TaxationMethod: z
              .enum(['NotSet', 'NetBased', 'ReliefAtSource', 'TaxReliefExcluded'])
              .meta({ description: "The pensions' taxation method" })
              .exactOptional(),
            UpperThreshold: z
              .number()
              .meta({ description: "The pensions' upper threshold" })
              .exactOptional(),
            UseAEThresholds: z
              .boolean()
              .meta({ description: "The pensions' use a e thresholds" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(PensionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPensionPensionIdRevisionRevisionNumber: t.procedure
    .input(z.object({ EmployerId: z.string(), PensionId: z.string(), RevisionNumber: z.string() }))
    .output(PensionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPensionPensionIdRevisionRevisionNumber: t.procedure
    .input(z.object({ EmployerId: z.string(), PensionId: z.string(), RevisionNumber: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPensionPensionIdRevisions: t.procedure
    .input(z.object({ EmployerId: z.string(), PensionId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPensionPensionIdEffectiveDate: t.procedure
    .input(z.object({ EmployerId: z.string(), PensionId: z.string(), EffectiveDate: z.iso.date() }))
    .output(PensionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPensionPensionIdEffectiveDate: t.procedure
    .input(z.object({ EmployerId: z.string(), PensionId: z.string(), EffectiveDate: z.iso.date() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPensions: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdPensions: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        Pension: z
          .object({
            AECompatible: z
              .boolean()
              .meta({ description: "The pensions' a e compatible" })
              .exactOptional(),
            Certification: z
              .enum(['NotSet', 'Set1', 'Set2', 'Set3'])
              .meta({ description: "The pensions' certification" })
              .exactOptional(),
            Code: z.string().meta({ description: "The pensions' code" }).exactOptional(),
            ContributionDeductionDay: z
              .int32()
              .meta({ description: "The pensions' contribution deduction day" })
              .exactOptional(),
            EffectiveDate: z.iso
              .date()
              .meta({ description: "The pensions' effective date" })
              .exactOptional(),
            EmployeeContributionCash: z
              .number()
              .meta({ description: "The pensions' employee contribution cash" })
              .exactOptional(),
            EmployeeContributionPercent: z
              .number()
              .meta({ description: "The pensions' employee contribution percent" })
              .exactOptional(),
            EmployerContributionCash: z
              .number()
              .meta({ description: "The pensions' employer contribution cash" })
              .exactOptional(),
            EmployerContributionPercent: z
              .number()
              .meta({ description: "The pensions' employer contribution percent" })
              .exactOptional(),
            EmployerNiSaving: z
              .boolean()
              .meta({ description: "The pensions' employer ni saving" })
              .exactOptional(),
            EmployerNiSavingPercentage: z
              .number()
              .meta({ description: "The pensions' employer ni saving percentage" })
              .exactOptional(),
            Group: z.string().meta({ description: "The pensions' group" }).exactOptional(),
            LowerThreshold: z
              .number()
              .meta({ description: "The pensions' lower threshold" })
              .exactOptional(),
            MetaData: z.object({}).meta({ description: "The pensions' meta data" }).exactOptional(),
            NextRevisionDate: z.iso
              .date()
              .meta({ description: "The pensions' next revision date" })
              .exactOptional(),
            PensionablePayCodes: z
              .object({ PayCode: z.array(z.string()).exactOptional() })
              .meta({ description: "The pensions' pensionable pay codes" })
              .exactOptional(),
            ProRataMethod: z
              .enum([
                'NotSet',
                'Annual260Days',
                'Annual365Days',
                'AnnualQualifyingDays',
                'DaysPerCalendarMonth',
                'DaysPerTaxPeriod',
                'WorkingDaysPerCalendarMonth',
                'WeekDaysPerCalendarMonth',
              ])
              .meta({ description: "The pensions' pro rata method" })
              .exactOptional(),
            ProviderEmployerRef: z
              .string()
              .meta({ description: "The pensions' provider employer ref" })
              .exactOptional(),
            ProviderName: z
              .string()
              .meta({ description: "The pensions' provider name" })
              .exactOptional(),
            QualifyingPayCodes: z
              .object({ PayCode: z.array(z.string()).exactOptional() })
              .meta({ description: "The pensions' qualifying pay codes" })
              .exactOptional(),
            RasRoundingOverride: z
              .enum([
                'NotSet',
                'PennyUp',
                'PennyDown',
                'Bankers',
                'FiveUp',
                'FiveDown',
                'Floor',
                'Ceiling',
              ])
              .meta({ description: "The pensions' ras rounding override" })
              .exactOptional(),
            Revision: z.int32().meta({ description: "The pensions' revision" }).exactOptional(),
            RoundingOption: z
              .enum([
                'NotSet',
                'PennyUp',
                'PennyDown',
                'Bankers',
                'FiveUp',
                'FiveDown',
                'Floor',
                'Ceiling',
              ])
              .meta({ description: "The pensions' rounding option" })
              .exactOptional(),
            SalarySacrifice: z
              .boolean()
              .meta({ description: "The pensions' salary sacrifice" })
              .exactOptional(),
            SchemeName: z
              .string()
              .meta({ description: "The pensions' scheme name" })
              .exactOptional(),
            SubGroup: z.string().meta({ description: "The pensions' sub group" }).exactOptional(),
            TaxationMethod: z
              .enum(['NotSet', 'NetBased', 'ReliefAtSource', 'TaxReliefExcluded'])
              .meta({ description: "The pensions' taxation method" })
              .exactOptional(),
            UpperThreshold: z
              .number()
              .meta({ description: "The pensions' upper threshold" })
              .exactOptional(),
            UseAEThresholds: z
              .boolean()
              .meta({ description: "The pensions' use a e thresholds" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPensionsEffectiveDate: t.procedure
    .input(z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdReportLineReportLineId: t.procedure
    .input(z.object({ EmployerId: z.string(), ReportLineId: z.string() }))
    .output(ReportLineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdReportLines: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdReportingInstructionReportingInstructionId: t.procedure
    .input(z.object({ EmployerId: z.string(), ReportingInstructionId: z.string() }))
    .output(ReportingInstructionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdReportingInstructionReportingInstructionId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        ReportingInstructionId: z.string(),
        ReportingInstruction: z
          .object({
            EndDate: z.iso
              .date()
              .meta({ description: "The reporting instructions' end date" })
              .exactOptional(),
            StartDate: z.iso
              .date()
              .meta({ description: "The reporting instructions' start date" })
              .exactOptional(),
            TaxMonth: z
              .int32()
              .meta({ description: "The reporting instructions' tax month" })
              .exactOptional(),
            TaxYear: z
              .int32()
              .meta({ description: "The reporting instructions' tax year" })
              .exactOptional(),
            Value: z
              .number()
              .meta({ description: "The reporting instructions' value" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(ReportingInstructionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdReportingInstructionReportingInstructionId: t.procedure
    .input(z.object({ EmployerId: z.string(), ReportingInstructionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdReportingInstructions: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdReportingInstructions: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        ReportingInstruction: z
          .object({
            EndDate: z.iso
              .date()
              .meta({ description: "The reporting instructions' end date" })
              .exactOptional(),
            StartDate: z.iso
              .date()
              .meta({ description: "The reporting instructions' start date" })
              .exactOptional(),
            TaxMonth: z
              .int32()
              .meta({ description: "The reporting instructions' tax month" })
              .exactOptional(),
            TaxYear: z
              .int32()
              .meta({ description: "The reporting instructions' tax year" })
              .exactOptional(),
            Value: z
              .number()
              .meta({ description: "The reporting instructions' value" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRevisionRevisionNumber: t.procedure
    .input(z.object({ EmployerId: z.string(), RevisionNumber: z.string() }))
    .output(EmployerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdRevisionRevisionNumber: t.procedure
    .input(z.object({ EmployerId: z.string(), RevisionNumber: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRevisionRevisionNumberSummary: t.procedure
    .input(z.object({ EmployerId: z.string(), RevisionNumber: z.string() }))
    .output(EmployerSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRevisions: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRevisionsSummary: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactionRtiTransactionId: t.procedure
    .input(z.object({ EmployerId: z.string(), RtiTransactionId: z.string() }))
    .output(RtiTransactionBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdRtiTransactionRtiTransactionId: t.procedure
    .input(z.object({ EmployerId: z.string(), RtiTransactionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactionRtiTransactionIdSummary: t.procedure
    .input(z.object({ EmployerId: z.string(), RtiTransactionId: z.string() }))
    .output(RtiTransactionBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactionRtiTransactionIdTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), RtiTransactionId: z.string(), TagId: z.string() }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdRtiTransactionRtiTransactionIdTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), RtiTransactionId: z.string(), TagId: z.string() }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdRtiTransactionRtiTransactionIdTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), RtiTransactionId: z.string(), TagId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactionRtiTransactionIdTags: t.procedure
    .input(z.object({ EmployerId: z.string(), RtiTransactionId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactions: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactionsSummary: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactionsTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), TagId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactionsTags: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSecretSecretId: t.procedure
    .input(z.object({ EmployerId: z.string(), SecretId: z.string() }))
    .output(EmployerSecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdSecretSecretId: t.procedure
    .input(z.object({ EmployerId: z.string(), SecretId: z.string() }))
    .output(EmployerSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSecretSecretId: t.procedure
    .input(z.object({ EmployerId: z.string(), SecretId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSecrets: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdSecrets: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorId: t.procedure
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string() }))
    .output(SubContractorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdSubContractorSubContractorId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        SubContractor: z
          .object({
            Address: z
              .object({
                Address1: z.string().meta({ description: "The addresss' line 1" }).exactOptional(),
                Address2: z.string().meta({ description: "The addresss' line 2" }).exactOptional(),
                Address3: z.string().meta({ description: "The addresss' line 3" }).exactOptional(),
                Address4: z.string().meta({ description: "The addresss' line 4" }).exactOptional(),
                Country: z.string().meta({ description: "The addresss' country" }).exactOptional(),
                Postcode: z
                  .string()
                  .meta({ description: "The addresss' postcode" })
                  .exactOptional(),
              })
              .meta({ description: "The sub contractors' address" })
              .exactOptional(),
            BankAccount: z
              .object({
                AccountName: z
                  .string()
                  .meta({ description: "The bank accounts' account name" })
                  .exactOptional(),
                AccountNumber: z
                  .string()
                  .meta({ description: "The bank accounts' account number" })
                  .exactOptional(),
                BranchName: z
                  .string()
                  .meta({ description: "The bank accounts' branch name" })
                  .exactOptional(),
                Reference: z
                  .string()
                  .meta({ description: "The bank accounts' reference" })
                  .exactOptional(),
                SortCode: z
                  .string()
                  .meta({ description: "The bank accounts' sort code" })
                  .exactOptional(),
              })
              .meta({ description: "The sub contractors' bank account" })
              .exactOptional(),
            BusinessType: z
              .enum(['SoleTrader', 'Company', 'Partnership', 'Trust'])
              .meta({ description: "The sub contractors' business type" })
              .exactOptional(),
            CompanyName: z
              .string()
              .meta({ description: "The sub contractors' company name" })
              .exactOptional(),
            CompanyRegistrationNumber: z
              .string()
              .meta({ description: "The sub contractors' company registration number" })
              .exactOptional(),
            Deactivated: z
              .boolean()
              .meta({ description: "The sub contractors' deactivated" })
              .exactOptional(),
            EffectiveDate: z.iso
              .date()
              .meta({ description: "The sub contractors' effective date" })
              .exactOptional(),
            FirstName: z
              .string()
              .meta({ description: "The sub contractors' first name" })
              .exactOptional(),
            Initials: z
              .string()
              .meta({ description: "The sub contractors' initials" })
              .exactOptional(),
            LastName: z
              .string()
              .meta({ description: "The sub contractors' last name" })
              .exactOptional(),
            MetaData: z
              .object({})
              .meta({ description: "The sub contractors' meta data" })
              .exactOptional(),
            MiddleName: z
              .string()
              .meta({ description: "The sub contractors' middle name" })
              .exactOptional(),
            NextRevisionDate: z.iso
              .date()
              .meta({ description: "The sub contractors' next revision date" })
              .exactOptional(),
            NiNumber: z
              .string()
              .meta({ description: "The sub contractors' ni number" })
              .exactOptional(),
            PartnershipName: z
              .string()
              .meta({ description: "The sub contractors' partnership name" })
              .exactOptional(),
            PartnershipUniqueTaxReference: z
              .string()
              .meta({ description: "The sub contractors' partnership unique tax reference" })
              .exactOptional(),
            PayFrequency: z
              .enum(['Monthly', 'Weekly'])
              .meta({ description: "The sub contractors' pay frequency" })
              .exactOptional(),
            PaymentMethod: z
              .enum(['NotSet', 'Cash', 'Cheque', 'BACS', 'FasterPayments', 'Other'])
              .meta({ description: "The sub contractors' payment method" })
              .exactOptional(),
            Region: z
              .enum(['NotSet', 'England', 'Scotland', 'Wales'])
              .meta({ description: "The sub contractors' region" })
              .exactOptional(),
            Revision: z
              .int32()
              .meta({ description: "The sub contractors' revision" })
              .exactOptional(),
            TaxationStatus: z
              .enum(['Unmatched', 'Net', 'Gross'])
              .meta({ description: "The sub contractors' taxation status" })
              .exactOptional(),
            Telephone: z
              .string()
              .meta({ description: "The sub contractors' telephone" })
              .exactOptional(),
            Territory: z
              .literal('UnitedKingdom')
              .meta({ description: "The sub contractors' territory" })
              .exactOptional(),
            Title: z.string().meta({ description: "The sub contractors' title" }).exactOptional(),
            TradingName: z
              .string()
              .meta({ description: "The sub contractors' trading name" })
              .exactOptional(),
            UniqueTaxReference: z
              .string()
              .meta({ description: "The sub contractors' unique tax reference" })
              .exactOptional(),
            VatRegistered: z
              .boolean()
              .meta({ description: "The sub contractors' vat registered" })
              .exactOptional(),
            VatRegistrationNumber: z
              .string()
              .meta({ description: "The sub contractors' vat registration number" })
              .exactOptional(),
            VerificationDate: z.iso
              .datetime({ offset: true })
              .meta({ description: "The sub contractors' verification date" })
              .exactOptional(),
            VerificationNumber: z
              .string()
              .meta({ description: "The sub contractors' verification number" })
              .exactOptional(),
            WorksNumber: z
              .string()
              .meta({ description: "The sub contractors' works number" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(SubContractorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSubContractorSubContractorId: t.procedure
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdSubContractorSubContractorId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        SubContractor: z
          .object({
            Address: z
              .object({
                Address1: z.string().meta({ description: "The addresss' line 1" }).exactOptional(),
                Address2: z.string().meta({ description: "The addresss' line 2" }).exactOptional(),
                Address3: z.string().meta({ description: "The addresss' line 3" }).exactOptional(),
                Address4: z.string().meta({ description: "The addresss' line 4" }).exactOptional(),
                Country: z.string().meta({ description: "The addresss' country" }).exactOptional(),
                Postcode: z
                  .string()
                  .meta({ description: "The addresss' postcode" })
                  .exactOptional(),
              })
              .meta({ description: "The sub contractors' address" })
              .exactOptional(),
            BankAccount: z
              .object({
                AccountName: z
                  .string()
                  .meta({ description: "The bank accounts' account name" })
                  .exactOptional(),
                AccountNumber: z
                  .string()
                  .meta({ description: "The bank accounts' account number" })
                  .exactOptional(),
                BranchName: z
                  .string()
                  .meta({ description: "The bank accounts' branch name" })
                  .exactOptional(),
                Reference: z
                  .string()
                  .meta({ description: "The bank accounts' reference" })
                  .exactOptional(),
                SortCode: z
                  .string()
                  .meta({ description: "The bank accounts' sort code" })
                  .exactOptional(),
              })
              .meta({ description: "The sub contractors' bank account" })
              .exactOptional(),
            BusinessType: z
              .enum(['SoleTrader', 'Company', 'Partnership', 'Trust'])
              .meta({ description: "The sub contractors' business type" })
              .exactOptional(),
            CompanyName: z
              .string()
              .meta({ description: "The sub contractors' company name" })
              .exactOptional(),
            CompanyRegistrationNumber: z
              .string()
              .meta({ description: "The sub contractors' company registration number" })
              .exactOptional(),
            Deactivated: z
              .boolean()
              .meta({ description: "The sub contractors' deactivated" })
              .exactOptional(),
            EffectiveDate: z.iso
              .date()
              .meta({ description: "The sub contractors' effective date" })
              .exactOptional(),
            FirstName: z
              .string()
              .meta({ description: "The sub contractors' first name" })
              .exactOptional(),
            Initials: z
              .string()
              .meta({ description: "The sub contractors' initials" })
              .exactOptional(),
            LastName: z
              .string()
              .meta({ description: "The sub contractors' last name" })
              .exactOptional(),
            MetaData: z
              .object({})
              .meta({ description: "The sub contractors' meta data" })
              .exactOptional(),
            MiddleName: z
              .string()
              .meta({ description: "The sub contractors' middle name" })
              .exactOptional(),
            NextRevisionDate: z.iso
              .date()
              .meta({ description: "The sub contractors' next revision date" })
              .exactOptional(),
            NiNumber: z
              .string()
              .meta({ description: "The sub contractors' ni number" })
              .exactOptional(),
            PartnershipName: z
              .string()
              .meta({ description: "The sub contractors' partnership name" })
              .exactOptional(),
            PartnershipUniqueTaxReference: z
              .string()
              .meta({ description: "The sub contractors' partnership unique tax reference" })
              .exactOptional(),
            PayFrequency: z
              .enum(['Monthly', 'Weekly'])
              .meta({ description: "The sub contractors' pay frequency" })
              .exactOptional(),
            PaymentMethod: z
              .enum(['NotSet', 'Cash', 'Cheque', 'BACS', 'FasterPayments', 'Other'])
              .meta({ description: "The sub contractors' payment method" })
              .exactOptional(),
            Region: z
              .enum(['NotSet', 'England', 'Scotland', 'Wales'])
              .meta({ description: "The sub contractors' region" })
              .exactOptional(),
            Revision: z
              .int32()
              .meta({ description: "The sub contractors' revision" })
              .exactOptional(),
            TaxationStatus: z
              .enum(['Unmatched', 'Net', 'Gross'])
              .meta({ description: "The sub contractors' taxation status" })
              .exactOptional(),
            Telephone: z
              .string()
              .meta({ description: "The sub contractors' telephone" })
              .exactOptional(),
            Territory: z
              .literal('UnitedKingdom')
              .meta({ description: "The sub contractors' territory" })
              .exactOptional(),
            Title: z.string().meta({ description: "The sub contractors' title" }).exactOptional(),
            TradingName: z
              .string()
              .meta({ description: "The sub contractors' trading name" })
              .exactOptional(),
            UniqueTaxReference: z
              .string()
              .meta({ description: "The sub contractors' unique tax reference" })
              .exactOptional(),
            VatRegistered: z
              .boolean()
              .meta({ description: "The sub contractors' vat registered" })
              .exactOptional(),
            VatRegistrationNumber: z
              .string()
              .meta({ description: "The sub contractors' vat registration number" })
              .exactOptional(),
            VerificationDate: z.iso
              .datetime({ offset: true })
              .meta({ description: "The sub contractors' verification date" })
              .exactOptional(),
            VerificationNumber: z
              .string()
              .meta({ description: "The sub contractors' verification number" })
              .exactOptional(),
            WorksNumber: z
              .string()
              .meta({ description: "The sub contractors' works number" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(SubContractorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        CisInstructionId: z.string(),
      }),
    )
    .output(CisInstructionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        CisInstructionId: z.string(),
        CisInstruction: z
          .object({
            CisLineTag: z
              .string()
              .meta({ description: "The cis instructions' cis line tag" })
              .exactOptional(),
            CisLineType: z
              .string()
              .meta({ description: "The cis instructions' cis line type" })
              .exactOptional(),
            Description: z
              .string()
              .meta({ description: "The cis instructions' description" })
              .exactOptional(),
            PayFrequency: z
              .enum(['Monthly', 'Weekly'])
              .meta({ description: "The cis instructions' pay frequency" })
              .exactOptional(),
            PeriodEnd: z
              .int32()
              .meta({ description: "The cis instructions' period end" })
              .exactOptional(),
            PeriodStart: z
              .int32()
              .meta({ description: "The cis instructions' period start" })
              .exactOptional(),
            TaxYearEnd: z
              .int32()
              .meta({ description: "The cis instructions' tax year end" })
              .exactOptional(),
            TaxYearStart: z
              .int32()
              .meta({ description: "The cis instructions' tax year start" })
              .exactOptional(),
            UOM: z
              .enum(['NotSet', 'Minute', 'Hour', 'Day', 'Week', 'Month', 'Year', 'Unit'])
              .meta({ description: "The cis instructions' u o m" })
              .exactOptional(),
            Units: z.number().meta({ description: "The cis instructions' units" }).exactOptional(),
            VAT: z.number().meta({ description: "The cis instructions' v a t" }).exactOptional(),
            Value: z.number().meta({ description: "The cis instructions' value" }).exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(CisInstructionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        CisInstructionId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        CisInstructionId: z.string(),
      }),
    )
    .output(CisInstructionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagTagId:
    t.procedure
      .input(
        z.object({
          EmployerId: z.string(),
          SubContractorId: z.string(),
          CisInstructionId: z.string(),
          TagId: z.string(),
        }),
      )
      .output(TagSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagTagId:
    t.procedure
      .input(
        z.object({
          EmployerId: z.string(),
          SubContractorId: z.string(),
          CisInstructionId: z.string(),
          TagId: z.string(),
        }),
      )
      .output(TagSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagTagId:
    t.procedure
      .input(
        z.object({
          EmployerId: z.string(),
          SubContractorId: z.string(),
          CisInstructionId: z.string(),
          TagId: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTags: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        CisInstructionId: z.string(),
      }),
    )
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructions: t.procedure
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdSubContractorSubContractorIdCisInstructions: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        CisInstruction: z
          .object({
            CisLineTag: z
              .string()
              .meta({ description: "The cis instructions' cis line tag" })
              .exactOptional(),
            CisLineType: z
              .string()
              .meta({ description: "The cis instructions' cis line type" })
              .exactOptional(),
            Description: z
              .string()
              .meta({ description: "The cis instructions' description" })
              .exactOptional(),
            PayFrequency: z
              .enum(['Monthly', 'Weekly'])
              .meta({ description: "The cis instructions' pay frequency" })
              .exactOptional(),
            PeriodEnd: z
              .int32()
              .meta({ description: "The cis instructions' period end" })
              .exactOptional(),
            PeriodStart: z
              .int32()
              .meta({ description: "The cis instructions' period start" })
              .exactOptional(),
            TaxYearEnd: z
              .int32()
              .meta({ description: "The cis instructions' tax year end" })
              .exactOptional(),
            TaxYearStart: z
              .int32()
              .meta({ description: "The cis instructions' tax year start" })
              .exactOptional(),
            UOM: z
              .enum(['NotSet', 'Minute', 'Hour', 'Day', 'Week', 'Month', 'Year', 'Unit'])
              .meta({ description: "The cis instructions' u o m" })
              .exactOptional(),
            Units: z.number().meta({ description: "The cis instructions' units" }).exactOptional(),
            VAT: z.number().meta({ description: "The cis instructions' v a t" }).exactOptional(),
            Value: z.number().meta({ description: "The cis instructions' value" }).exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructionsTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string(), TagId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructionsTags: t.procedure
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineId: t.procedure
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string(), CisLineId: z.string() }))
    .output(CisLineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineId: t.procedure
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string(), CisLineId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagTagId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        CisLineId: z.string(),
        TagId: z.string(),
      }),
    )
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagTagId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        CisLineId: z.string(),
        TagId: z.string(),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagTagId: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        CisLineId: z.string(),
        TagId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTags: t.procedure
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string(), CisLineId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisLines: t.procedure
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisLinesTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string(), TagId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisLinesTags: t.procedure
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdJournalLines: t.procedure
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdRevisionRevisionNumber: t.procedure
    .input(
      z.object({ EmployerId: z.string(), SubContractorId: z.string(), RevisionNumber: z.string() }),
    )
    .output(SubContractorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSubContractorSubContractorIdRevisionRevisionNumber: t.procedure
    .input(
      z.object({ EmployerId: z.string(), SubContractorId: z.string(), RevisionNumber: z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdRevisions: t.procedure
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string(), TagId: z.string() }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdSubContractorSubContractorIdTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string(), TagId: z.string() }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSubContractorSubContractorIdTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string(), TagId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdTagTagIdEffectiveDate: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        TagId: z.string(),
        EffectiveDate: z.iso.date(),
      }),
    )
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdTags: t.procedure
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdTagsEffectiveDate: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        EffectiveDate: z.iso.date(),
      }),
    )
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdEffectiveDate: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        EffectiveDate: z.iso.date(),
      }),
    )
    .output(SubContractorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSubContractorSubContractorIdEffectiveDate: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        EffectiveDate: z.iso.date(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractors: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdSubContractors: t.procedure
    .input(
      z.object({
        EmployerId: z.string(),
        SubContractor: z
          .object({
            Address: z
              .object({
                Address1: z.string().meta({ description: "The addresss' line 1" }).exactOptional(),
                Address2: z.string().meta({ description: "The addresss' line 2" }).exactOptional(),
                Address3: z.string().meta({ description: "The addresss' line 3" }).exactOptional(),
                Address4: z.string().meta({ description: "The addresss' line 4" }).exactOptional(),
                Country: z.string().meta({ description: "The addresss' country" }).exactOptional(),
                Postcode: z
                  .string()
                  .meta({ description: "The addresss' postcode" })
                  .exactOptional(),
              })
              .meta({ description: "The sub contractors' address" })
              .exactOptional(),
            BankAccount: z
              .object({
                AccountName: z
                  .string()
                  .meta({ description: "The bank accounts' account name" })
                  .exactOptional(),
                AccountNumber: z
                  .string()
                  .meta({ description: "The bank accounts' account number" })
                  .exactOptional(),
                BranchName: z
                  .string()
                  .meta({ description: "The bank accounts' branch name" })
                  .exactOptional(),
                Reference: z
                  .string()
                  .meta({ description: "The bank accounts' reference" })
                  .exactOptional(),
                SortCode: z
                  .string()
                  .meta({ description: "The bank accounts' sort code" })
                  .exactOptional(),
              })
              .meta({ description: "The sub contractors' bank account" })
              .exactOptional(),
            BusinessType: z
              .enum(['SoleTrader', 'Company', 'Partnership', 'Trust'])
              .meta({ description: "The sub contractors' business type" })
              .exactOptional(),
            CompanyName: z
              .string()
              .meta({ description: "The sub contractors' company name" })
              .exactOptional(),
            CompanyRegistrationNumber: z
              .string()
              .meta({ description: "The sub contractors' company registration number" })
              .exactOptional(),
            Deactivated: z
              .boolean()
              .meta({ description: "The sub contractors' deactivated" })
              .exactOptional(),
            EffectiveDate: z.iso
              .date()
              .meta({ description: "The sub contractors' effective date" })
              .exactOptional(),
            FirstName: z
              .string()
              .meta({ description: "The sub contractors' first name" })
              .exactOptional(),
            Initials: z
              .string()
              .meta({ description: "The sub contractors' initials" })
              .exactOptional(),
            LastName: z
              .string()
              .meta({ description: "The sub contractors' last name" })
              .exactOptional(),
            MetaData: z
              .object({})
              .meta({ description: "The sub contractors' meta data" })
              .exactOptional(),
            MiddleName: z
              .string()
              .meta({ description: "The sub contractors' middle name" })
              .exactOptional(),
            NextRevisionDate: z.iso
              .date()
              .meta({ description: "The sub contractors' next revision date" })
              .exactOptional(),
            NiNumber: z
              .string()
              .meta({ description: "The sub contractors' ni number" })
              .exactOptional(),
            PartnershipName: z
              .string()
              .meta({ description: "The sub contractors' partnership name" })
              .exactOptional(),
            PartnershipUniqueTaxReference: z
              .string()
              .meta({ description: "The sub contractors' partnership unique tax reference" })
              .exactOptional(),
            PayFrequency: z
              .enum(['Monthly', 'Weekly'])
              .meta({ description: "The sub contractors' pay frequency" })
              .exactOptional(),
            PaymentMethod: z
              .enum(['NotSet', 'Cash', 'Cheque', 'BACS', 'FasterPayments', 'Other'])
              .meta({ description: "The sub contractors' payment method" })
              .exactOptional(),
            Region: z
              .enum(['NotSet', 'England', 'Scotland', 'Wales'])
              .meta({ description: "The sub contractors' region" })
              .exactOptional(),
            Revision: z
              .int32()
              .meta({ description: "The sub contractors' revision" })
              .exactOptional(),
            TaxationStatus: z
              .enum(['Unmatched', 'Net', 'Gross'])
              .meta({ description: "The sub contractors' taxation status" })
              .exactOptional(),
            Telephone: z
              .string()
              .meta({ description: "The sub contractors' telephone" })
              .exactOptional(),
            Territory: z
              .literal('UnitedKingdom')
              .meta({ description: "The sub contractors' territory" })
              .exactOptional(),
            Title: z.string().meta({ description: "The sub contractors' title" }).exactOptional(),
            TradingName: z
              .string()
              .meta({ description: "The sub contractors' trading name" })
              .exactOptional(),
            UniqueTaxReference: z
              .string()
              .meta({ description: "The sub contractors' unique tax reference" })
              .exactOptional(),
            VatRegistered: z
              .boolean()
              .meta({ description: "The sub contractors' vat registered" })
              .exactOptional(),
            VatRegistrationNumber: z
              .string()
              .meta({ description: "The sub contractors' vat registration number" })
              .exactOptional(),
            VerificationDate: z.iso
              .datetime({ offset: true })
              .meta({ description: "The sub contractors' verification date" })
              .exactOptional(),
            VerificationNumber: z
              .string()
              .meta({ description: "The sub contractors' verification number" })
              .exactOptional(),
            WorksNumber: z
              .string()
              .meta({ description: "The sub contractors' works number" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorsTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), TagId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorsTags: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorsEffectiveDate: t.procedure
    .input(z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSummary: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(EmployerSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), TagId: z.string() }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), TagId: z.string() }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), TagId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdTagTagIdEffectiveDate: t.procedure
    .input(z.object({ EmployerId: z.string(), TagId: z.string(), EffectiveDate: z.iso.date() }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdTags: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdTagsEffectiveDate: t.procedure
    .input(z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionId: t.procedure
    .input(z.object({ EmployerId: z.string(), ThirdPartyTransactionId: z.string() }))
    .output(ThirdPartyTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionId: t.procedure
    .input(z.object({ EmployerId: z.string(), ThirdPartyTransactionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagTagId: t.procedure
    .input(
      z.object({ EmployerId: z.string(), ThirdPartyTransactionId: z.string(), TagId: z.string() }),
    )
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagTagId: t.procedure
    .input(
      z.object({ EmployerId: z.string(), ThirdPartyTransactionId: z.string(), TagId: z.string() }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagTagId: t.procedure
    .input(
      z.object({ EmployerId: z.string(), ThirdPartyTransactionId: z.string(), TagId: z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTags: t.procedure
    .input(z.object({ EmployerId: z.string(), ThirdPartyTransactionId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdThirdPartyTransactions: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdThirdPartyTransactionsTagTagId: t.procedure
    .input(z.object({ EmployerId: z.string(), TagId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdThirdPartyTransactionsTags: t.procedure
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEffectiveDate: t.procedure
    .input(z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() }))
    .output(EmployerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEffectiveDate: t.procedure
    .input(z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEffectiveDateSummary: t.procedure
    .input(z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() }))
    .output(EmployerSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
