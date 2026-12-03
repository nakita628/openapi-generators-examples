import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AEAssessmentSchema,
  ApplicationSecretSchema,
  BatchJobInstructionSchema,
  CisInstructionSchema,
  CisJobInstructionBaseSchema,
  CisLineSchema,
  CisLineTypeSchema,
  CisTransactionSchema,
  CommentarySchema,
  DpsJobInstructionSchema,
  DpsMessageSchema,
  EmployeeSchema,
  EmployeeSecretSchema,
  EmployeeSummarySchema,
  EmployerSchema,
  EmployerSecretSchema,
  EmployerSummarySchema,
  HealthCheckSchema,
  HolidaySchemeSchema,
  JobInfoSchema,
  JournalExpressionDataTableSchema,
  JournalInstructionSchema,
  JournalLineSchema,
  LinkCollectionSchema,
  LinkSchema,
  NominalCodeSchema,
  PayCodeSchema,
  PayInstructionSchema,
  PayLineSchema,
  PayRunJobInstructionSchema,
  PayRunSchema,
  PayScheduleSchema,
  PensionSchema,
  PermissionSchema,
  QuerySchema,
  ReportDefinitionSchema,
  ReportLineSchema,
  ReportingInstructionSchema,
  RtiJobInstructionSchema,
  RtiTransactionBaseSchema,
  SubContractorSchema,
  TagSchema,
  ThirdPartyJobInstructionSchema,
  ThirdPartyTransactionSchema,
  TransformDefinitionSchema,
  UserSchema,
} from './components'

export const contract = {
  getEmployerEmployerId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}',
      tags: ['Employer'],
      summary: 'Gets the employer',
      description: 'Get the specified employer object',
      successDescription: 'The employer object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(EmployerSchema),
  putEmployerEmployerId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}',
      tags: ['Employer'],
      summary: 'Updates the Employer',
      description: 'Updates the existing specified employer object',
      successDescription: 'The employer object.',
    })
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
    .output(EmployerSchema),
  deleteEmployerEmployerId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}',
      tags: ['Employer'],
      summary: 'Delete an Employer',
      description: 'Delete the specified employer',
      successStatus: 204,
    })
    .input(z.object({ EmployerId: z.string() })),
  patchEmployerEmployerId: oc
    .route({
      method: 'PATCH',
      path: '/Employer/{EmployerId}',
      tags: ['Employer'],
      summary: 'Patches the employer',
      description: 'Patches the specified employer with the supplied values',
      successDescription: 'The employer object.',
    })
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
    .output(EmployerSchema),
  getEmployerEmployerIdCisLineTypeCisLineTypeId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/CisLineType/{CisLineTypeId}',
      tags: ['CIS'],
      summary: 'Get CIS line type from employer',
      description: 'Gets the specified CIS line type from employer.',
      successDescription: 'The cis line type object.',
    })
    .input(z.object({ EmployerId: z.string(), CisLineTypeId: z.string() }))
    .output(CisLineTypeSchema),
  putEmployerEmployerIdCisLineTypeCisLineTypeId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}/CisLineType/{CisLineTypeId}',
      tags: ['CIS'],
      summary: 'Updates the CIS line type',
      description: 'Updates the existing specified CIS line type object',
      successDescription: 'The cis line type object.',
    })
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
    .output(CisLineTypeSchema),
  deleteEmployerEmployerIdCisLineTypeCisLineTypeId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/CisLineType/{CisLineTypeId}',
      tags: ['CIS'],
      summary: 'Delete an CIS line type',
      description: 'Delete the specified CIS line type',
      successStatus: 204,
    })
    .input(z.object({ EmployerId: z.string(), CisLineTypeId: z.string() })),
  getEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/CisLineType/{CisLineTypeId}/Tag/{TagId}',
      tags: ['Tagging', 'CIS'],
      summary: 'Get CIS line type tag',
      description: 'Gets the tag from the CIS line type',
      successDescription: 'The tag object.',
    })
    .input(z.object({ EmployerId: z.string(), CisLineTypeId: z.string(), TagId: z.string() }))
    .output(TagSchema),
  putEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}/CisLineType/{CisLineTypeId}/Tag/{TagId}',
      tags: ['Tagging', 'CIS'],
      summary: 'Insert CIS line type tag',
      description: 'Inserts a new tag on the CIS line type',
      successDescription: 'The tag object.',
    })
    .input(z.object({ EmployerId: z.string(), CisLineTypeId: z.string(), TagId: z.string() }))
    .output(TagSchema),
  deleteEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/CisLineType/{CisLineTypeId}/Tag/{TagId}',
      tags: ['Tagging', 'CIS'],
      summary: 'Delete CIS line type tag',
      description: 'Deletes a tag from the CIS line type',
    })
    .input(z.object({ EmployerId: z.string(), CisLineTypeId: z.string(), TagId: z.string() })),
  getEmployerEmployerIdCisLineTypeCisLineTypeIdTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/CisLineType/{CisLineTypeId}/Tags',
      tags: ['Tagging', 'CIS'],
      summary: 'Get all tags from the CIS line type',
      description: 'Gets all the tags from the CIS line type',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), CisLineTypeId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdCisLineTypes: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/CisLineTypes',
      tags: ['CIS'],
      summary: 'Get CIS line types from employer.',
      description: 'Get links to all CIS line types for the specified employer.',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema),
  postEmployerEmployerIdCisLineTypes: oc
    .route({
      method: 'POST',
      path: '/Employer/{EmployerId}/CisLineTypes',
      tags: ['CIS'],
      summary: 'Create a new CIS line type',
      description: 'Create a new CIS line type object',
      successStatus: 201,
      successDescription: 'The link object.',
    })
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
    .output(LinkSchema),
  getEmployerEmployerIdCisLineTypesTagTagId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/CisLineTypes/Tag/{TagId}',
      tags: ['Tagging', 'CIS'],
      summary: 'Get CIS line types with tag',
      description: 'Gets the CIS line type with the tag',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), TagId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdCisLineTypesTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/CisLineTypes/Tags',
      tags: ['Tagging', 'CIS'],
      summary: 'Get all CIS line type tags',
      description: 'Gets all the CIS line type tags',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdCisTransactionCisTransactionId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/CisTransaction/{CisTransactionId}',
      tags: ['CIS'],
      summary: 'Get the CIS transaction',
      description: 'Returns the specified CIS transaction',
      successDescription: 'The cis transaction object.',
    })
    .input(z.object({ EmployerId: z.string(), CisTransactionId: z.string() }))
    .output(CisTransactionSchema),
  deleteEmployerEmployerIdCisTransactionCisTransactionId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/CisTransaction/{CisTransactionId}',
      tags: ['CIS'],
      summary: 'Delete the CIS transaction',
      description: 'Deletes the specified CIS transaction',
    })
    .input(z.object({ EmployerId: z.string(), CisTransactionId: z.string() })),
  getEmployerEmployerIdCisTransactions: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/CisTransactions',
      tags: ['CIS'],
      summary: 'Get all CIS transactions for the employer',
      description: 'Get links for all CIS transactions for the specified employer',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdDpsMessageDpsMessageId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/DpsMessage/{DpsMessageId}',
      tags: ['DpsMessage'],
      summary: 'Gets the DPS message',
      description: 'Gets the DPS message',
      successDescription: 'The dps message object.',
    })
    .input(z.object({ EmployerId: z.string(), DpsMessageId: z.string() }))
    .output(DpsMessageSchema),
  putEmployerEmployerIdDpsMessageDpsMessageId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}/DpsMessage/{DpsMessageId}',
      tags: ['DpsMessage'],
      summary: 'Puts the DPS message',
      description: 'Puts the DPS message',
      successStatus: 201,
      successDescription: 'The dps message object.',
    })
    .input(z.object({ EmployerId: z.string(), DpsMessageId: z.string() }))
    .output(DpsMessageSchema),
  deleteEmployerEmployerIdDpsMessageDpsMessageId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/DpsMessage/{DpsMessageId}',
      tags: ['DpsMessage'],
      summary: 'Deletes the DPS message',
      description: 'Deletes the DPS message',
      successStatus: 204,
    })
    .input(z.object({ EmployerId: z.string(), DpsMessageId: z.string() })),
  patchEmployerEmployerIdDpsMessageDpsMessageId: oc
    .route({
      method: 'PATCH',
      path: '/Employer/{EmployerId}/DpsMessage/{DpsMessageId}',
      tags: ['DpsMessage'],
      summary: 'Patches the DPS message',
      description: 'Patches the specified DPS message with the supplied values',
      successDescription: 'The dps message object.',
    })
    .input(z.object({ EmployerId: z.string(), DpsMessageId: z.string() }))
    .output(DpsMessageSchema),
  getEmployerEmployerIdDpsMessages: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/DpsMessages',
      tags: ['DpsMessage'],
      summary: 'Gets the DPS messages',
      description: 'Gets the DPS message links',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema),
  postEmployerEmployerIdDpsMessages: oc
    .route({
      method: 'POST',
      path: '/Employer/{EmployerId}/DpsMessages',
      tags: ['DpsMessage'],
      summary: 'Posta the DPS message',
      description: 'Insert new DPS message',
      successStatus: 201,
      successDescription: 'The link object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkSchema),
  getEmployerEmployerIdEmployeeEmployeeId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}',
      tags: ['Employee'],
      summary: 'Get employee from employer',
      description: 'Gets the specified employee from employer by employee code.',
      successDescription: 'The employee object.',
    })
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() }))
    .output(EmployeeSchema),
  putEmployerEmployerIdEmployeeEmployeeId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}',
      tags: ['Employee'],
      summary: 'Updates the Employee',
      description: 'Updates the existing specified employee object',
      successDescription: 'The employee object.',
    })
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
    .output(EmployeeSchema),
  deleteEmployerEmployerIdEmployeeEmployeeId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}',
      tags: ['Employee'],
      summary: 'Delete an Employee',
      description: 'Delete the specified employee',
      successStatus: 204,
    })
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() })),
  patchEmployerEmployerIdEmployeeEmployeeId: oc
    .route({
      method: 'PATCH',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}',
      tags: ['Employee'],
      summary: 'Patches the employee',
      description: 'Patches the specified employee with the supplied values',
      successDescription: 'The employee object.',
    })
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
    .output(EmployeeSchema),
  getEmployerEmployerIdEmployeeEmployeeIdAEAssessmentAEAssessmentId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/AEAssessment/{AEAssessmentId}',
      tags: ['AEAssessment', 'Employee'],
      summary: 'Get the auto enrolment assessment',
      description: 'Gets the auto enrolment assessment from the specified employee',
      successDescription: 'The a e assessment object.',
    })
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string(), AEAssessmentId: z.string() }))
    .output(AEAssessmentSchema),
  putEmployerEmployerIdEmployeeEmployeeIdAEAssessmentAEAssessmentId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/AEAssessment/{AEAssessmentId}',
      tags: ['AEAssessment'],
      summary: 'Insert new auto enrolment assessment',
      description:
        'Creates a new auto enrolment assessment for the employee. Used to insert historical assessments',
      successDescription: 'The a e assessment object.',
    })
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
    .output(AEAssessmentSchema),
  deleteEmployerEmployerIdEmployeeEmployeeIdAEAssessmentAEAssessmentId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/AEAssessment/{AEAssessmentId}',
      tags: ['AEAssessment'],
      summary: 'Delete auto enrolment assessment',
      description:
        'Deletes an existing auto enrolment assessment for the employee. Used to remove historical assessments',
    })
    .input(
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), AEAssessmentId: z.string() }),
    ),
  getEmployerEmployerIdEmployeeEmployeeIdAEAssessments: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/AEAssessments',
      tags: ['AEAssessment', 'Employee'],
      summary: 'Get the auto enrolment assessments',
      description: 'Gets all auto enrolment assessments from the specified employee',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() }))
    .output(LinkCollectionSchema),
  postEmployerEmployerIdEmployeeEmployeeIdAEAssessments: oc
    .route({
      method: 'POST',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/AEAssessments',
      tags: ['AEAssessment'],
      summary: 'Insert new auto enrolment assessment',
      description:
        'Creates a new auto enrolment assessment for the employee. Used to insert historical assessments',
      successDescription: 'The link object.',
    })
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
    .output(LinkSchema),
  getEmployerEmployerIdEmployeeEmployeeIdCommentaries: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/Commentaries',
      tags: ['Employee'],
      summary: 'Get links to all commentaries for the specified employee',
      description: 'Get links to all commentaries for the specified employee.',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdEmployeeEmployeeIdCommentaryCommentaryId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/Commentary/{CommentaryId}',
      tags: ['Employee'],
      summary: 'Get commentary from employee',
      description: 'Gets the specified commentary report from the employee',
      successDescription: 'The commentary object.',
    })
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string(), CommentaryId: z.string() }))
    .output(CommentarySchema),
  getEmployerEmployerIdEmployeeEmployeeIdJournalLines: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/JournalLines',
      tags: ['Journals'],
      summary: 'Gets the journal Lines from the specified employee',
      description: 'Get links to all journal lines for the specified employee',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/PayInstruction/{PayInstructionId}',
      tags: ['PayInstruction'],
      summary: 'Gets the specified pay instruction from the employee',
      description: 'Returns the specified pay instruction from employee',
      successDescription: 'The pay instruction object.',
    })
    .input(
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), PayInstructionId: z.string() }),
    )
    .output(PayInstructionSchema),
  putEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/PayInstruction/{PayInstructionId}',
      tags: ['PayInstruction'],
      summary: 'Update a Pay Instruction',
      description: 'Updates the existing specified pay instruction object',
      successDescription: 'The pay instruction object.',
    })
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
    .output(PayInstructionSchema),
  deleteEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/PayInstruction/{PayInstructionId}',
      tags: ['PayInstruction'],
      summary: 'Deletes a pay instruction',
      description: 'Delete the specified pay instruction',
      successStatus: 204,
    })
    .input(
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), PayInstructionId: z.string() }),
    ),
  patchEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionId: oc
    .route({
      method: 'PATCH',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/PayInstruction/{PayInstructionId}',
      tags: ['PayInstruction'],
      summary: 'Sparse Update of a Pay Instruction',
      description: 'Patches the specified pay instruction with the supplied values',
      successDescription: 'The pay instruction object.',
    })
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
    .output(PayInstructionSchema),
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagTagId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/PayInstruction/{PayInstructionId}/Tag/{TagId}',
      tags: ['Tagging'],
      summary: 'Get pay instruction tag',
      description: 'Gets the tag from the pay instruction',
      successDescription: 'The tag object.',
    })
    .input(
      z.object({
        EmployerId: z.string(),
        EmployeeId: z.string(),
        PayInstructionId: z.string(),
        TagId: z.string(),
      }),
    )
    .output(TagSchema),
  putEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagTagId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/PayInstruction/{PayInstructionId}/Tag/{TagId}',
      tags: ['Tagging'],
      summary: 'Insert pay instruction tag',
      description: 'Inserts a new tag on the pay instruction',
      successDescription: 'The tag object.',
    })
    .input(
      z.object({
        EmployerId: z.string(),
        EmployeeId: z.string(),
        PayInstructionId: z.string(),
        TagId: z.string(),
      }),
    )
    .output(TagSchema),
  deleteEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagTagId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/PayInstruction/{PayInstructionId}/Tag/{TagId}',
      tags: ['Tagging'],
      summary: 'Delete pay instruction tag',
      description: 'Deletes a tag from the pay instruction',
    })
    .input(
      z.object({
        EmployerId: z.string(),
        EmployeeId: z.string(),
        PayInstructionId: z.string(),
        TagId: z.string(),
      }),
    ),
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/PayInstruction/{PayInstructionId}/Tags',
      tags: ['Tagging'],
      summary: 'Get all tags from the pay instruction',
      description: 'Gets all the tags from the pay instruction',
      successDescription: 'The link collection object.',
    })
    .input(
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), PayInstructionId: z.string() }),
    )
    .output(LinkCollectionSchema),
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructions: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/PayInstructions',
      tags: ['PayInstruction'],
      summary: 'Gets the pay instructions from the specified employee',
      description: 'Get links to all pay instructions for the specified employee',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() }))
    .output(LinkCollectionSchema),
  postEmployerEmployerIdEmployeeEmployeeIdPayInstructions: oc
    .route({
      method: 'POST',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/PayInstructions',
      tags: ['PayInstruction'],
      summary: 'Creates a new Pay Instruction',
      description: 'Creates a new pay instruction object',
      successStatus: 201,
      successDescription: 'The link object.',
    })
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
    .output(LinkSchema),
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructionsTagTagId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/PayInstructions/Tag/{TagId}',
      tags: ['Tagging', 'PayInstruction'],
      summary: 'Get pay instructions with tag',
      description: 'Gets the pay instructions with the tag',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string(), TagId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructionsTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/PayInstructions/Tags',
      tags: ['Tagging', 'PayInstruction'],
      summary: 'Get all pay instruction tags',
      description: 'Gets all the pay instruction tags',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/PayLine/{PayLineId}',
      tags: ['PayLine'],
      summary: 'Gets the specified pay line from the employee',
      description: 'Returns the specified pay line from employee',
      successDescription: 'The pay line object.',
    })
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string(), PayLineId: z.string() }))
    .output(PayLineSchema),
  getEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagTagId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/PayLine/{PayLineId}/Tag/{TagId}',
      tags: ['Tagging'],
      summary: 'Get pay line tag',
      description: 'Gets the tag from the pay line',
      successDescription: 'The tag object.',
    })
    .input(
      z.object({
        EmployerId: z.string(),
        EmployeeId: z.string(),
        PayLineId: z.string(),
        TagId: z.string(),
      }),
    )
    .output(TagSchema),
  putEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagTagId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/PayLine/{PayLineId}/Tag/{TagId}',
      tags: ['Tagging'],
      summary: 'Insert pay line tag',
      description: 'Inserts a new tag on the pay line',
      successDescription: 'The tag object.',
    })
    .input(
      z.object({
        EmployerId: z.string(),
        EmployeeId: z.string(),
        PayLineId: z.string(),
        TagId: z.string(),
      }),
    )
    .output(TagSchema),
  deleteEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagTagId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/PayLine/{PayLineId}/Tag/{TagId}',
      tags: ['Tagging'],
      summary: 'Delete pay line tag',
      description: 'Deletes a tag from the pay line',
    })
    .input(
      z.object({
        EmployerId: z.string(),
        EmployeeId: z.string(),
        PayLineId: z.string(),
        TagId: z.string(),
      }),
    ),
  getEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/PayLine/{PayLineId}/Tags',
      tags: ['Tagging'],
      summary: 'Get all tags from the pay line',
      description: 'Gets all the tags from the pay line',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string(), PayLineId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdEmployeeEmployeeIdPayLines: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/PayLines',
      tags: ['PayLine'],
      summary: 'Gets the pay lines from the specified employee',
      description: 'Get links to all pay lines for the specified employee',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdEmployeeEmployeeIdPayLinesTagTagId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/PayLines/Tag/{TagId}',
      tags: ['Tagging', 'PayLine'],
      summary: 'Get pay lines with tag',
      description: 'Gets the pay line with the tag',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string(), TagId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdEmployeeEmployeeIdPayLinesTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/PayLines/Tags',
      tags: ['Tagging', 'PayLine'],
      summary: 'Get all pay line tags',
      description: 'Gets all the pay line tags',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdEmployeeEmployeeIdPayRuns: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/PayRuns',
      tags: ['PayRun', 'Employee'],
      summary: 'Gets the pay runs from the employee',
      description: 'Get links to all pay runs for the specified employee.',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdEmployeeEmployeeIdRevisionRevisionNumber: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/Revision/{RevisionNumber}',
      tags: ['Employee'],
      summary: 'Gets the employee by revision number',
      description: 'Get the employee revision matching the specified revision number',
      successDescription: 'The employee object.',
    })
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string(), RevisionNumber: z.string() }))
    .output(EmployeeSchema),
  deleteEmployerEmployerIdEmployeeEmployeeIdRevisionRevisionNumber: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/Revision/{RevisionNumber}',
      tags: ['Employee'],
      summary: 'Delete an Employee revision matching the specified revision number.',
      description: 'Deletes the specified employee revision for the matching revision number',
      successStatus: 204,
    })
    .input(
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), RevisionNumber: z.string() }),
    ),
  getEmployerEmployerIdEmployeeEmployeeIdRevisionRevisionNumberSummary: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/Revision/{RevisionNumber}/Summary',
      tags: ['Employee'],
      summary: 'Gets the employee summary by revision number',
      description: 'Get the employee revision summary matching the specified revision number',
      successDescription: 'The employee summary object.',
    })
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string(), RevisionNumber: z.string() }))
    .output(EmployeeSummarySchema),
  getEmployerEmployerIdEmployeeEmployeeIdRevisions: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/Revisions',
      tags: ['Employee'],
      summary: 'Get all employee revisions',
      description: 'Gets links to all employee revisions',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdEmployeeEmployeeIdRevisionsSummary: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/Revisions/Summary',
      tags: ['Employee'],
      summary: 'Get all employee revision summaries',
      description: 'Gets links to all employee revision summaries',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdEmployeeEmployeeIdSecretSecretId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/Secret/{SecretId}',
      tags: ['Employee'],
      summary: 'Get employee secret',
      description: 'Get the public visible employee secret object',
      successDescription: 'The employee secret object.',
    })
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string(), SecretId: z.string() }))
    .output(EmployeeSecretSchema),
  putEmployerEmployerIdEmployeeEmployeeIdSecretSecretId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/Secret/{SecretId}',
      tags: ['Employee'],
      summary: 'Create a new employee secret',
      description: 'Create / update an employee secret at the given resource location',
      successStatus: 201,
      successDescription: 'The employee secret object.',
    })
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string(), SecretId: z.string() }))
    .output(EmployeeSecretSchema),
  deleteEmployerEmployerIdEmployeeEmployeeIdSecretSecretId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/Secret/{SecretId}',
      tags: ['Employee'],
      summary: 'Deletes employee secret',
      description: 'Deletes an employee secret from the given resource location',
      successStatus: 204,
    })
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string(), SecretId: z.string() })),
  getEmployerEmployerIdEmployeeEmployeeIdSecrets: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/Secrets',
      tags: ['Employee'],
      summary: 'Get all employee secret links',
      description: 'Get all the employee secret links',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() }))
    .output(LinkCollectionSchema),
  postEmployerEmployerIdEmployeeEmployeeIdSecrets: oc
    .route({
      method: 'POST',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/Secrets',
      tags: ['Employee'],
      summary: 'Create a new employee secret',
      description: 'Create new employee secret using auto generated resource location key',
      successStatus: 201,
      successDescription: 'The link object.',
    })
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() }))
    .output(LinkSchema),
  getEmployerEmployerIdEmployeeEmployeeIdSummary: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/Summary',
      tags: ['Employee'],
      summary: 'Get employee summary from employer',
      description: 'Gets the specified employee summary data from employer by employee code.',
      successDescription: 'The employee summary object.',
    })
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() }))
    .output(EmployeeSummarySchema),
  getEmployerEmployerIdEmployeeEmployeeIdTagTagId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/Tag/{TagId}',
      tags: ['Tagging'],
      summary: 'Get employee tag',
      description: 'Gets the tag from the employee',
      successDescription: 'The tag object.',
    })
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string(), TagId: z.string() }))
    .output(TagSchema),
  putEmployerEmployerIdEmployeeEmployeeIdTagTagId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/Tag/{TagId}',
      tags: ['Tagging'],
      summary: 'Insert employee tag',
      description: 'Inserts a new tag on the employee',
      successDescription: 'The tag object.',
    })
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string(), TagId: z.string() }))
    .output(TagSchema),
  deleteEmployerEmployerIdEmployeeEmployeeIdTagTagId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/Tag/{TagId}',
      tags: ['Tagging'],
      summary: 'Delete employee tag',
      description: 'Deletes a tag from the employee',
    })
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string(), TagId: z.string() })),
  getEmployerEmployerIdEmployeeEmployeeIdTagTagIdEffectiveDate: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/Tag/{TagId}/{EffectiveDate}',
      tags: ['Tagging'],
      summary: 'Get employee revision tag',
      description: 'Gets the tag from the employee revision',
      successDescription: 'The tag object.',
    })
    .input(
      z.object({
        EmployerId: z.string(),
        EmployeeId: z.string(),
        TagId: z.string(),
        EffectiveDate: z.iso.date(),
      }),
    )
    .output(TagSchema),
  getEmployerEmployerIdEmployeeEmployeeIdTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/Tags',
      tags: ['Tagging'],
      summary: 'Get all employee tags',
      description: 'Gets all the tags from the employee',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), EmployeeId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdEmployeeEmployeeIdTagsEffectiveDate: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/Tags/{EffectiveDate}',
      tags: ['Tagging'],
      summary: 'Get all employee revision tags',
      description: 'Gets all the tags from the employee revision',
      successDescription: 'The link collection object.',
    })
    .input(
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), EffectiveDate: z.iso.date() }),
    )
    .output(LinkCollectionSchema),
  getEmployerEmployerIdEmployeeEmployeeIdEffectiveDate: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/{EffectiveDate}',
      tags: ['Employee'],
      summary: 'Get employee by effective date.',
      description: "Returns the employee's state at the specified effective date.",
      successDescription: 'The employee object.',
    })
    .input(
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), EffectiveDate: z.iso.date() }),
    )
    .output(EmployeeSchema),
  deleteEmployerEmployerIdEmployeeEmployeeIdEffectiveDate: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/{EffectiveDate}',
      tags: ['Employee'],
      summary: 'Delete an Employee revision matching the specified revision date.',
      description: 'Deletes the specified employee revision for the matching revision date',
      successStatus: 204,
    })
    .input(
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), EffectiveDate: z.iso.date() }),
    ),
  getEmployerEmployerIdEmployeeEmployeeIdEffectiveDateSummary: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/{EffectiveDate}/Summary',
      tags: ['Employee'],
      summary: 'Get employee summary by effective date.',
      description: 'Gets the employee summary for the specified effective date.',
      successDescription: 'The employee summary object.',
    })
    .input(
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), EffectiveDate: z.iso.date() }),
    )
    .output(EmployeeSummarySchema),
  getEmployerEmployerIdEmployees: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employees',
      tags: ['Employee'],
      summary: 'Get employees from employer.',
      description: 'Get links to all employees for the specified employer.',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema),
  postEmployerEmployerIdEmployees: oc
    .route({
      method: 'POST',
      path: '/Employer/{EmployerId}/Employees',
      tags: ['Employee'],
      summary: 'Create a new Employee',
      description: 'Create a new employee object',
      successStatus: 201,
      successDescription: 'The link object.',
    })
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
    .output(LinkSchema),
  getEmployerEmployerIdEmployeesSummary: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employees/Summary',
      tags: ['Employee'],
      summary: 'Get employee summaries from employer.',
      description: 'Get links to all employee summaries for the specified employer.',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdEmployeesTagTagId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employees/Tag/{TagId}',
      tags: ['Tagging', 'Employee'],
      summary: 'Get employees with tag',
      description: 'Gets the employees with the tag',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), TagId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdEmployeesTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employees/Tags',
      tags: ['Tagging', 'Employee'],
      summary: 'Get all employee tags',
      description: 'Gets all the employee tags',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdEmployeesEffectiveDate: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employees/{EffectiveDate}',
      tags: ['Employee'],
      summary: 'Get employees from employer at a given effective date.',
      description: 'Get links to all employees for the employer on specified effective date.',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdEmployeesEffectiveDateSummary: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employees/{EffectiveDate}/Summary',
      tags: ['Employee'],
      summary: 'Get employee summaries from employer at a given effective date.',
      description:
        'Get links to all employee summaries for the employer on specified effective date.',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/HolidayScheme/{HolidaySchemeId}',
      tags: ['HolidayScheme'],
      summary: 'Get holiday scheme from employer',
      description: 'Gets the specified holiday scheme from employer.',
      successDescription: 'The holiday scheme object.',
    })
    .input(z.object({ EmployerId: z.string(), HolidaySchemeId: z.string() }))
    .output(HolidaySchemeSchema),
  putEmployerEmployerIdHolidaySchemeHolidaySchemeId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}/HolidayScheme/{HolidaySchemeId}',
      tags: ['HolidayScheme'],
      summary: 'Updates the holiday scheme',
      description: 'Updates the existing specified holiday scheme object',
      successDescription: 'The holiday scheme object.',
    })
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
    .output(HolidaySchemeSchema),
  deleteEmployerEmployerIdHolidaySchemeHolidaySchemeId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/HolidayScheme/{HolidaySchemeId}',
      tags: ['HolidayScheme'],
      summary: 'Delete an holiday scheme',
      description: 'Delete the specified holiday scheme',
      successStatus: 204,
    })
    .input(z.object({ EmployerId: z.string(), HolidaySchemeId: z.string() })),
  patchEmployerEmployerIdHolidaySchemeHolidaySchemeId: oc
    .route({
      method: 'PATCH',
      path: '/Employer/{EmployerId}/HolidayScheme/{HolidaySchemeId}',
      tags: ['HolidayScheme'],
      summary: 'Patches the holiday scheme',
      description: 'Patches the specified holiday scheme with the supplied values',
      successDescription: 'The holiday scheme object.',
    })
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
    .output(HolidaySchemeSchema),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdRevisionRevisionNumber: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/HolidayScheme/{HolidaySchemeId}/Revision/{RevisionNumber}',
      tags: ['HolidayScheme'],
      summary: 'Gets the holiday scheme revision by revision number',
      description: 'Get the holiday scheme revision matching the specified revision number',
      successDescription: 'The holiday scheme object.',
    })
    .input(
      z.object({ EmployerId: z.string(), HolidaySchemeId: z.string(), RevisionNumber: z.string() }),
    )
    .output(HolidaySchemeSchema),
  deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdRevisionRevisionNumber: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/HolidayScheme/{HolidaySchemeId}/Revision/{RevisionNumber}',
      tags: ['HolidayScheme'],
      summary: 'Delete an HolidayScheme revision matching the specified revision number.',
      description: 'Deletes the specified holiday scheme revision for the matching revision number',
      successStatus: 204,
    })
    .input(
      z.object({ EmployerId: z.string(), HolidaySchemeId: z.string(), RevisionNumber: z.string() }),
    ),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdRevisions: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/HolidayScheme/{HolidaySchemeId}/Revisions',
      tags: ['HolidayScheme'],
      summary: 'Get all holiday scheme revisions',
      description: 'Gets links to all the holiday scheme revisions',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), HolidaySchemeId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/HolidayScheme/{HolidaySchemeId}/Tag/{TagId}',
      tags: ['Tagging', 'HolidayScheme'],
      summary: 'Get holiday scheme tag',
      description: 'Gets the tag from the holiday scheme',
      successDescription: 'The tag object.',
    })
    .input(z.object({ EmployerId: z.string(), HolidaySchemeId: z.string(), TagId: z.string() }))
    .output(TagSchema),
  putEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}/HolidayScheme/{HolidaySchemeId}/Tag/{TagId}',
      tags: ['Tagging', 'HolidayScheme'],
      summary: 'Insert holiday scheme tag',
      description: 'Inserts a new tag on the holiday scheme',
      successDescription: 'The tag object.',
    })
    .input(z.object({ EmployerId: z.string(), HolidaySchemeId: z.string(), TagId: z.string() }))
    .output(TagSchema),
  deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/HolidayScheme/{HolidaySchemeId}/Tag/{TagId}',
      tags: ['Tagging', 'HolidayScheme'],
      summary: 'Delete holiday scheme tag',
      description: 'Deletes a tag from the holiday scheme',
    })
    .input(z.object({ EmployerId: z.string(), HolidaySchemeId: z.string(), TagId: z.string() })),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagIdEffectiveDate: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/HolidayScheme/{HolidaySchemeId}/Tag/{TagId}/{EffectiveDate}',
      tags: ['Tagging', 'HolidayScheme'],
      summary: 'Get holiday scheme revision tag',
      description: 'Gets the tag from the holiday scheme revision',
      successDescription: 'The tag object.',
    })
    .input(
      z.object({
        EmployerId: z.string(),
        HolidaySchemeId: z.string(),
        TagId: z.string(),
        EffectiveDate: z.iso.date(),
      }),
    )
    .output(TagSchema),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/HolidayScheme/{HolidaySchemeId}/Tags',
      tags: ['Tagging', 'HolidayScheme'],
      summary: 'Get all tags from the holiday scheme',
      description: 'Gets all the tags from the holiday scheme',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), HolidaySchemeId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagsEffectiveDate: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/HolidayScheme/{HolidaySchemeId}/Tags/{EffectiveDate}',
      tags: ['Tagging', 'HolidayScheme'],
      summary: 'Get all holiday scheme revision tags',
      description: 'Gets all the tags from the holiday scheme revision',
      successDescription: 'The link collection object.',
    })
    .input(
      z.object({
        EmployerId: z.string(),
        HolidaySchemeId: z.string(),
        EffectiveDate: z.iso.date(),
      }),
    )
    .output(LinkCollectionSchema),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdEffectiveDate: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/HolidayScheme/{HolidaySchemeId}/{EffectiveDate}',
      tags: ['HolidayScheme'],
      summary: 'Get holiday scheme by effective date.',
      description: "Returns the holiday scheme's state at the specified effective date.",
      successDescription: 'The holiday scheme object.',
    })
    .input(
      z.object({
        EmployerId: z.string(),
        HolidaySchemeId: z.string(),
        EffectiveDate: z.iso.date(),
      }),
    )
    .output(HolidaySchemeSchema),
  deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdEffectiveDate: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/HolidayScheme/{HolidaySchemeId}/{EffectiveDate}',
      tags: ['HolidayScheme'],
      summary: 'Delete an holiday scheme revision matching the specified revision date.',
      description: 'Deletes the specified holiday scheme revision for the matching revision date',
      successStatus: 204,
    })
    .input(
      z.object({
        EmployerId: z.string(),
        HolidaySchemeId: z.string(),
        EffectiveDate: z.iso.date(),
      }),
    ),
  getEmployerEmployerIdHolidaySchemes: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/HolidaySchemes',
      tags: ['HolidayScheme'],
      summary: 'Get holiday schemes from employer.',
      description: 'Get links to all holiday schemes for the specified employer.',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema),
  postEmployerEmployerIdHolidaySchemes: oc
    .route({
      method: 'POST',
      path: '/Employer/{EmployerId}/HolidaySchemes',
      tags: ['HolidayScheme'],
      summary: 'Create a new holiday scheme',
      description: 'Create a new holiday scheme object',
      successStatus: 201,
      successDescription: 'The link object.',
    })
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
    .output(LinkSchema),
  getEmployerEmployerIdHolidaySchemesTagTagId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/HolidaySchemes/Tag/{TagId}',
      tags: ['Tagging', 'HolidayScheme'],
      summary: 'Get holiday schemes with tag',
      description: 'Gets the holiday scheme with the tag',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), TagId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdHolidaySchemesTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/HolidaySchemes/Tags',
      tags: ['Tagging', 'HolidayScheme'],
      summary: 'Get all holiday scheme tags',
      description: 'Gets all the holiday scheme tags',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdHolidaySchemesEffectiveDate: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/HolidaySchemes/{EffectiveDate}',
      tags: ['HolidayScheme'],
      summary: 'Get holiday schemes from employer at a given effective date.',
      description: 'Get links to all holiday schemes for the employer on specified effective date.',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdJournalInstructionJournalInstructionId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/JournalInstruction/{JournalInstructionId}',
      tags: ['Journals'],
      summary: 'Gets the specified journal instruction from the employer',
      description: 'Returns the specified journal instruction from employer',
      successDescription: 'The journal instruction object.',
    })
    .input(z.object({ EmployerId: z.string(), JournalInstructionId: z.string() }))
    .output(JournalInstructionSchema),
  putEmployerEmployerIdJournalInstructionJournalInstructionId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}/JournalInstruction/{JournalInstructionId}',
      tags: ['Journals'],
      summary: 'Update a Journal Instruction',
      description: 'Updates the existing specified Journal instruction object',
      successDescription: 'The journal instruction object.',
    })
    .input(z.object({ EmployerId: z.string(), JournalInstructionId: z.string() }))
    .output(JournalInstructionSchema),
  deleteEmployerEmployerIdJournalInstructionJournalInstructionId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/JournalInstruction/{JournalInstructionId}',
      tags: ['Journals'],
      summary: 'Deletes a Journal instruction',
      description: 'Delete the specified Journal instruction',
      successStatus: 204,
    })
    .input(z.object({ EmployerId: z.string(), JournalInstructionId: z.string() })),
  getEmployerEmployerIdJournalInstructions: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/JournalInstructions',
      tags: ['Journals'],
      summary: 'Gets the Journal instructions from the specified employer',
      description: 'Get links to all journal instructions for the specified employer',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema),
  postEmployerEmployerIdJournalInstructions: oc
    .route({
      method: 'POST',
      path: '/Employer/{EmployerId}/JournalInstructions',
      tags: ['Journals'],
      summary: 'Creates a new Journal Instruction',
      description: 'Creates a new Journal instruction object',
      successStatus: 201,
      successDescription: 'The link object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkSchema),
  getEmployerEmployerIdJournalLineJournalLineId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/JournalLine/{JournalLineId}',
      tags: ['Journals'],
      summary: 'Gets the specified journal Line from the employer',
      description: 'Returns the specified journal Line from employer',
      successDescription: 'The journal line object.',
    })
    .input(z.object({ EmployerId: z.string(), JournalLineId: z.string() }))
    .output(JournalLineSchema),
  getEmployerEmployerIdJournalLineJournalLineIdTagTagId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/JournalLine/{JournalLineId}/Tag/{TagId}',
      tags: ['Tagging', 'JournalLine'],
      summary: 'Get journal line tag',
      description: 'Gets a tag from the journal line',
      successDescription: 'The tag object.',
    })
    .input(z.object({ EmployerId: z.string(), JournalLineId: z.string(), TagId: z.string() }))
    .output(TagSchema),
  putEmployerEmployerIdJournalLineJournalLineIdTagTagId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}/JournalLine/{JournalLineId}/Tag/{TagId}',
      tags: ['Tagging', 'JournalLine'],
      summary: 'Insert journal line tag',
      description: 'Inserts a tag on the journal line',
      successDescription: 'The tag object.',
    })
    .input(z.object({ EmployerId: z.string(), JournalLineId: z.string(), TagId: z.string() }))
    .output(TagSchema),
  deleteEmployerEmployerIdJournalLineJournalLineIdTagTagId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/JournalLine/{JournalLineId}/Tag/{TagId}',
      tags: ['Tagging', 'JournalLine'],
      summary: 'Delete journal line tag',
      description: 'Deletes a tag from the journal line',
    })
    .input(z.object({ EmployerId: z.string(), JournalLineId: z.string(), TagId: z.string() })),
  getEmployerEmployerIdJournalLineJournalLineIdTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/JournalLine/{JournalLineId}/Tags',
      tags: ['Tagging', 'JournalLine'],
      summary: 'Get tags from journal line',
      description: 'Gets all tags from the journal line',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), JournalLineId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdJournalLines: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/JournalLines',
      tags: ['Journals'],
      summary: 'Gets the Journal Lines from the specified employer',
      description: 'Get links to all journal Lines for the specified employer',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdJournalLinesTagTagId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/JournalLines/Tag/{TagId}',
      tags: ['Tagging', 'JournalLine'],
      summary: 'Get links to tagged journal lines',
      description: 'Gets the journal lines with the specified tag',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), TagId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdJournalLinesTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/JournalLines/Tags',
      tags: ['Tagging', 'JournalLine'],
      summary: 'Get all journal line tags',
      description: 'Gets all the journal line tags',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdNominalCodeNominalCodeId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/NominalCode/{NominalCodeId}',
      tags: ['NominalCode'],
      summary: 'Gets the nominal code',
      description: 'Gets the nominal code',
      successDescription: 'The nominal code object.',
    })
    .input(z.object({ EmployerId: z.string(), NominalCodeId: z.string() }))
    .output(NominalCodeSchema),
  putEmployerEmployerIdNominalCodeNominalCodeId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}/NominalCode/{NominalCodeId}',
      tags: ['NominalCode'],
      summary: 'Insert nominal code',
      description: 'Inserts a new nominal code at the specified resource location',
      successStatus: 201,
      successDescription: 'The nominal code object.',
    })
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
    .output(NominalCodeSchema),
  deleteEmployerEmployerIdNominalCodeNominalCodeId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/NominalCode/{NominalCodeId}',
      tags: ['NominalCode'],
      summary: 'Deletes the nominal codes',
      description: 'Deletes the nominal code',
      successStatus: 204,
    })
    .input(z.object({ EmployerId: z.string(), NominalCodeId: z.string() })),
  getEmployerEmployerIdNominalCodeNominalCodeIdPayCodes: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/NominalCode/{NominalCodeId}/PayCodes',
      tags: ['PayCode'],
      summary: 'Gets the pay codes by nominal code',
      description: 'Get the pay codes that share the specified nominal code',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), NominalCodeId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdNominalCodes: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/NominalCodes',
      tags: ['NominalCode'],
      summary: 'Gets the nominal codes',
      description: 'Gets the nominal code links',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema),
  postEmployerEmployerIdNominalCodes: oc
    .route({
      method: 'POST',
      path: '/Employer/{EmployerId}/NominalCodes',
      tags: ['NominalCode'],
      summary: 'Insert nominal code',
      description: 'Inserts a new nominal code',
      successStatus: 201,
      successDescription: 'The link object.',
    })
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
    .output(LinkSchema),
  getEmployerEmployerIdPayCodePayCodeId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PayCode/{PayCodeId}',
      tags: ['PayCode'],
      summary: 'Gets the specified pay code from the employer',
      description: 'Returns the specified pay code from the employer',
      successDescription: 'The pay code object.',
    })
    .input(z.object({ EmployerId: z.string(), PayCodeId: z.string() }))
    .output(PayCodeSchema),
  putEmployerEmployerIdPayCodePayCodeId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}/PayCode/{PayCodeId}',
      tags: ['PayCode'],
      summary: 'Updates a pay code',
      description: 'Updates the existing specified pay code object',
      successDescription: 'The pay code object.',
    })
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
    .output(PayCodeSchema),
  deleteEmployerEmployerIdPayCodePayCodeId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/PayCode/{PayCodeId}',
      tags: ['PayCode'],
      summary: 'Deletes a pay code',
      description: 'Delete the specified pay code',
      successStatus: 204,
    })
    .input(z.object({ EmployerId: z.string(), PayCodeId: z.string() })),
  patchEmployerEmployerIdPayCodePayCodeId: oc
    .route({
      method: 'PATCH',
      path: '/Employer/{EmployerId}/PayCode/{PayCodeId}',
      tags: ['PayCode'],
      summary: 'Patches the pay code',
      description: 'Patches the specified pay code object with the supplied values',
      successDescription: 'The pay code object.',
    })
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
    .output(PayCodeSchema),
  getEmployerEmployerIdPayCodePayCodeIdRevisionRevisionNumber: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PayCode/{PayCodeId}/Revision/{RevisionNumber}',
      tags: ['PayCode'],
      summary: 'Gets the pay code by revision number',
      description: 'Get the pay code revision matching the specified revision number',
      successDescription: 'The pay code object.',
    })
    .input(z.object({ EmployerId: z.string(), PayCodeId: z.string(), RevisionNumber: z.string() }))
    .output(PayCodeSchema),
  deleteEmployerEmployerIdPayCodePayCodeIdRevisionRevisionNumber: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/PayCode/{PayCodeId}/Revision/{RevisionNumber}',
      tags: ['PayCode'],
      summary: 'Delete an PayCode revision matching the specified revision number.',
      description: 'Deletes the specified pay code revision for the matching revision number',
      successStatus: 204,
    })
    .input(z.object({ EmployerId: z.string(), PayCodeId: z.string(), RevisionNumber: z.string() })),
  getEmployerEmployerIdPayCodePayCodeIdRevisions: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PayCode/{PayCodeId}/Revisions',
      tags: ['PayCode'],
      summary: 'Get all revisions of the Pay Code',
      description: 'Returns links to all revisions of the pay code',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), PayCodeId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdPayCodePayCodeIdTagTagId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PayCode/{PayCodeId}/Tag/{TagId}',
      tags: ['Tagging'],
      summary: 'Get pay code tag',
      description: 'Gets the tag from the pay code',
      successDescription: 'The tag object.',
    })
    .input(z.object({ EmployerId: z.string(), PayCodeId: z.string(), TagId: z.string() }))
    .output(TagSchema),
  putEmployerEmployerIdPayCodePayCodeIdTagTagId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}/PayCode/{PayCodeId}/Tag/{TagId}',
      tags: ['Tagging'],
      summary: 'Insert pay code tag',
      description: 'Inserts a new tag on the pay code',
      successDescription: 'The tag object.',
    })
    .input(z.object({ EmployerId: z.string(), PayCodeId: z.string(), TagId: z.string() }))
    .output(TagSchema),
  deleteEmployerEmployerIdPayCodePayCodeIdTagTagId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/PayCode/{PayCodeId}/Tag/{TagId}',
      tags: ['Tagging'],
      summary: 'Delete pay code tag',
      description: 'Deletes a tag from the pay code',
    })
    .input(z.object({ EmployerId: z.string(), PayCodeId: z.string(), TagId: z.string() })),
  getEmployerEmployerIdPayCodePayCodeIdTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PayCode/{PayCodeId}/Tags',
      tags: ['Tagging'],
      summary: 'Get all pay code tags',
      description: 'Gets all the tags from the pay code',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), PayCodeId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdPayCodePayCodeIdEffectiveDate: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PayCode/{PayCodeId}/{EffectiveDate}',
      tags: ['PayCode'],
      summary: 'Gets pay code for specified date',
      description: 'Gets the pay code revision for the specified effective date',
      successDescription: 'The pay code object.',
    })
    .input(z.object({ EmployerId: z.string(), PayCodeId: z.string(), EffectiveDate: z.iso.date() }))
    .output(PayCodeSchema),
  deleteEmployerEmployerIdPayCodePayCodeIdEffectiveDate: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/PayCode/{PayCodeId}/{EffectiveDate}',
      tags: ['PayCode'],
      summary: 'Deletes a pay code revision',
      description: 'Delete the pay code revision for the specified date',
      successStatus: 204,
    })
    .input(
      z.object({ EmployerId: z.string(), PayCodeId: z.string(), EffectiveDate: z.iso.date() }),
    ),
  getEmployerEmployerIdPayCodes: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PayCodes',
      tags: ['PayCode'],
      summary: 'Gets the pay codes from the employer',
      description: 'Get links to all the pay codes for the specified employer',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema),
  postEmployerEmployerIdPayCodes: oc
    .route({
      method: 'POST',
      path: '/Employer/{EmployerId}/PayCodes',
      tags: ['PayCode'],
      summary: 'Create a new pay code',
      description: 'Create a new pay code object',
      successStatus: 201,
      successDescription: 'The link object.',
    })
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
    .output(LinkSchema),
  getEmployerEmployerIdPayCodesTagTagId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PayCodes/Tag/{TagId}',
      tags: ['Tagging', 'PayCode'],
      summary: 'Get pay codes with tag',
      description: 'Gets the pay codes with the tag',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), TagId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdPayCodesTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PayCodes/Tags',
      tags: ['Tagging', 'PayCode'],
      summary: 'Get all pay code tags',
      description: 'Gets all the pay code tags',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdPayCodesEffectiveDate: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PayCodes/{EffectiveDate}',
      tags: ['PayCode'],
      summary: 'Gets all pay codes for specified date',
      description: 'Gets the effective pay code revision for the specified date',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdPaySchedulePayScheduleId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PaySchedule/{PayScheduleId}',
      tags: ['PaySchedule'],
      summary: 'Gets the specified pay schedule from the employer',
      description: 'Returns the specified pay schedule object from employer',
      successDescription: 'The pay schedule object.',
    })
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string() }))
    .output(PayScheduleSchema),
  putEmployerEmployerIdPaySchedulePayScheduleId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}/PaySchedule/{PayScheduleId}',
      tags: ['PaySchedule'],
      summary: 'Updates a pay schedule',
      description: 'Updates the existing specified pay schedule object',
      successDescription: 'The pay schedule object.',
    })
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
    .output(PayScheduleSchema),
  deleteEmployerEmployerIdPaySchedulePayScheduleId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/PaySchedule/{PayScheduleId}',
      tags: ['PaySchedule'],
      summary: 'Deletes a pay schedule',
      description: 'Delete the specified pay schedule',
      successStatus: 204,
    })
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string() })),
  getEmployerEmployerIdPaySchedulePayScheduleIdEmployees: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PaySchedule/{PayScheduleId}/Employees',
      tags: ['Employee', 'PaySchedule'],
      summary: 'Get all employees revisions from a pay schedule.',
      description:
        'Gets links to all employee revisions that have ever existed in the specified pay schedule.',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdPaySchedulePayScheduleIdEmployeesEffectiveDate: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PaySchedule/{PayScheduleId}/Employees/{EffectiveDate}',
      tags: ['Employee', 'PaySchedule'],
      summary: 'Get employees from a pay schedule on effective date.',
      description:
        'Gets links to all employee revisions in the specified pay schedule for the given effective date.',
      successDescription: 'The link collection object.',
    })
    .input(
      z.object({ EmployerId: z.string(), PayScheduleId: z.string(), EffectiveDate: z.iso.date() }),
    )
    .output(LinkCollectionSchema),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PaySchedule/{PayScheduleId}/PayRun/{PayRunId}',
      tags: ['PayRun', 'PaySchedule'],
      summary: 'Gets the pay run from the pay schedule',
      description: 'Returns the pay run from the pay schedule',
      successDescription: 'The pay run object.',
    })
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }))
    .output(PayRunSchema),
  deleteEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/PaySchedule/{PayScheduleId}/PayRun/{PayRunId}',
      tags: ['PayRun'],
      summary: 'Deletes a pay run',
      description: 'Delete the specified pay run',
      successStatus: 204,
    })
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() })),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdAEAssessments: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PaySchedule/{PayScheduleId}/PayRun/{PayRunId}/AEAssessments',
      tags: ['AEAssessment', 'PayRun'],
      summary: 'Get the auto enrolment assessments',
      description: 'Gets all auto enrolment assessments from the specified pay run',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdCommentaries: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PaySchedule/{PayScheduleId}/PayRun/{PayRunId}/Commentaries',
      tags: ['PayRun'],
      summary: 'Get links to all commentaries for the specified pay run',
      description: 'Get links to all commentaries for the specified pay run.',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }))
    .output(LinkCollectionSchema),
  deleteEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdEmployeeEmployeeId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/PaySchedule/{PayScheduleId}/PayRun/{PayRunId}/Employee/{EmployeeId}',
      tags: ['PayRun'],
      summary: 'Deletes a pay run employee',
      description: 'Delete pay run results for a single employee',
      successStatus: 204,
    })
    .input(
      z.object({
        EmployerId: z.string(),
        PayScheduleId: z.string(),
        PayRunId: z.string(),
        EmployeeId: z.string(),
      }),
    ),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdEmployeeEmployeeIdCommentary: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PaySchedule/{PayScheduleId}/PayRun/{PayRunId}/Employee/{EmployeeId}/Commentary',
      tags: ['Employee', 'PayRun'],
      summary: 'Get commentary from payrun by specified employee.',
      description: 'Get commentary from payrun by specified employee.',
      successDescription: 'The commentary object.',
    })
    .input(
      z.object({
        EmployerId: z.string(),
        PayScheduleId: z.string(),
        PayRunId: z.string(),
        EmployeeId: z.string(),
      }),
    )
    .output(CommentarySchema),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdEmployees: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PaySchedule/{PayScheduleId}/PayRun/{PayRunId}/Employees',
      tags: ['Employee', 'PayRun'],
      summary: 'Get employees from the pay run',
      description: 'Gets links to all employees included in the specified pay run.',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdJournalLines: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PaySchedule/{PayScheduleId}/PayRun/{PayRunId}/JournalLines',
      tags: ['Journals'],
      summary: 'Gets the journal Lines from the specified pay run',
      description: 'Get links to all journal lines for the specified pay run',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdPayLines: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PaySchedule/{PayScheduleId}/PayRun/{PayRunId}/PayLines',
      tags: ['PayLine'],
      summary: 'Gets the pay lines from the specified pay run',
      description: 'Get links to all pay lines for the specified pay run',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdReportLines: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PaySchedule/{PayScheduleId}/PayRun/{PayRunId}/ReportLines',
      tags: ['ReportLine', 'PayRun'],
      summary: 'Gets the report lines from the specified pay run',
      description: 'Returns all report lines associated with the specified pay run',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagTagId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PaySchedule/{PayScheduleId}/PayRun/{PayRunId}/Tag/{TagId}',
      tags: ['Tagging'],
      summary: 'Get pay run tag',
      description: 'Gets the tag from the pay run',
      successDescription: 'The tag object.',
    })
    .input(
      z.object({
        EmployerId: z.string(),
        PayScheduleId: z.string(),
        PayRunId: z.string(),
        TagId: z.string(),
      }),
    )
    .output(TagSchema),
  putEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagTagId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}/PaySchedule/{PayScheduleId}/PayRun/{PayRunId}/Tag/{TagId}',
      tags: ['Tagging'],
      summary: 'Insert pay run tag',
      description: 'Inserts a new tag on the pay run',
      successDescription: 'The tag object.',
    })
    .input(
      z.object({
        EmployerId: z.string(),
        PayScheduleId: z.string(),
        PayRunId: z.string(),
        TagId: z.string(),
      }),
    )
    .output(TagSchema),
  deleteEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagTagId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/PaySchedule/{PayScheduleId}/PayRun/{PayRunId}/Tag/{TagId}',
      tags: ['Tagging'],
      summary: 'Delete pay run tag',
      description: 'Deletes a tag from the pay run',
    })
    .input(
      z.object({
        EmployerId: z.string(),
        PayScheduleId: z.string(),
        PayRunId: z.string(),
        TagId: z.string(),
      }),
    ),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PaySchedule/{PayScheduleId}/PayRun/{PayRunId}/Tags',
      tags: ['Tagging'],
      summary: 'Get all pay run tags',
      description: 'Gets all the tags from the pay run',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRuns: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PaySchedule/{PayScheduleId}/PayRuns',
      tags: ['PayRun', 'PaySchedule'],
      summary: 'Gets the pay runs from the pay schedule',
      description: 'Get links to all pay runs for the specified pay schedule',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunsTagTagId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PaySchedule/{PayScheduleId}/PayRuns/Tag/{TagId}',
      tags: ['Tagging', 'PayRun'],
      summary: 'Get pay runs with tag',
      description: 'Gets the pay runs with the tag',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string(), TagId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunsTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PaySchedule/{PayScheduleId}/PayRuns/Tags',
      tags: ['Tagging', 'PayRun'],
      summary: 'Get all pay run tags',
      description: 'Gets all the pay run tags',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdPaySchedulePayScheduleIdTagTagId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PaySchedule/{PayScheduleId}/Tag/{TagId}',
      tags: ['Tagging'],
      summary: 'Get pay schedule tag',
      description: 'Gets the tag from the pay schedule',
      successDescription: 'The tag object.',
    })
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string(), TagId: z.string() }))
    .output(TagSchema),
  putEmployerEmployerIdPaySchedulePayScheduleIdTagTagId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}/PaySchedule/{PayScheduleId}/Tag/{TagId}',
      tags: ['Tagging'],
      summary: 'Insert pay schedule tag',
      description: 'Inserts a new tag on the pay schedule',
      successDescription: 'The tag object.',
    })
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string(), TagId: z.string() }))
    .output(TagSchema),
  deleteEmployerEmployerIdPaySchedulePayScheduleIdTagTagId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/PaySchedule/{PayScheduleId}/Tag/{TagId}',
      tags: ['Tagging'],
      summary: 'Delete pay schedule tag',
      description: 'Deletes a tag from the pay schedule',
    })
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string(), TagId: z.string() })),
  getEmployerEmployerIdPaySchedulePayScheduleIdTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PaySchedule/{PayScheduleId}/Tags',
      tags: ['Tagging'],
      summary: 'Get all pay schedule tags',
      description: 'Gets all the tags from the pay schedule',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), PayScheduleId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdPaySchedules: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PaySchedules',
      tags: ['PaySchedule'],
      summary: 'Gets the pay schedule from the specified employer',
      description: 'Get links to all pay schedules for the specified employer',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema),
  postEmployerEmployerIdPaySchedules: oc
    .route({
      method: 'POST',
      path: '/Employer/{EmployerId}/PaySchedules',
      tags: ['PaySchedule'],
      summary: 'Create a new pay schedule',
      description: 'Create a new pay schedule object',
      successStatus: 201,
      successDescription: 'The link object.',
    })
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
    .output(LinkSchema),
  getEmployerEmployerIdPaySchedulesTagTagId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PaySchedules/Tag/{TagId}',
      tags: ['Tagging', 'PaySchedule'],
      summary: 'Get pay schedule with tag',
      description: 'Gets the pay schedules with the tag',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), TagId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdPaySchedulesTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PaySchedules/Tags',
      tags: ['Tagging', 'PaySchedule'],
      summary: 'Get all pay schedule tags',
      description: 'Gets all the pay schedule tags',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdPensionPensionId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Pension/{PensionId}',
      tags: ['Pension'],
      summary: 'Get pension from employer',
      description: 'Gets the specified pension from employer by pension code.',
      successDescription: 'The pension object.',
    })
    .input(z.object({ EmployerId: z.string(), PensionId: z.string() }))
    .output(PensionSchema),
  putEmployerEmployerIdPensionPensionId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}/Pension/{PensionId}',
      tags: ['Pension'],
      summary: 'Updates the Pension',
      description: 'Updates existing or inserts the specified pension object',
      successDescription: 'The pension object.',
    })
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
    .output(PensionSchema),
  deleteEmployerEmployerIdPensionPensionId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/Pension/{PensionId}',
      tags: ['Pension'],
      summary: 'Delete a Pension',
      description: 'Delete the specified ppension',
      successStatus: 204,
    })
    .input(z.object({ EmployerId: z.string(), PensionId: z.string() })),
  patchEmployerEmployerIdPensionPensionId: oc
    .route({
      method: 'PATCH',
      path: '/Employer/{EmployerId}/Pension/{PensionId}',
      tags: ['Pension'],
      summary: 'Patches the pension',
      description: 'Patches the specified pension with the supplied values',
      successDescription: 'The pension object.',
    })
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
    .output(PensionSchema),
  getEmployerEmployerIdPensionPensionIdRevisionRevisionNumber: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Pension/{PensionId}/Revision/{RevisionNumber}',
      tags: ['Pension'],
      summary: 'Gets the pension by revision number',
      description: 'Get the pension revision matching the specified revision number',
      successDescription: 'The pension object.',
    })
    .input(z.object({ EmployerId: z.string(), PensionId: z.string(), RevisionNumber: z.string() }))
    .output(PensionSchema),
  deleteEmployerEmployerIdPensionPensionIdRevisionRevisionNumber: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/Pension/{PensionId}/Revision/{RevisionNumber}',
      tags: ['Pension'],
      summary: 'Delete an Pension revision matching the specified revision number.',
      description: 'Deletes the specified pension revision for the matching revision number',
      successStatus: 204,
    })
    .input(z.object({ EmployerId: z.string(), PensionId: z.string(), RevisionNumber: z.string() })),
  getEmployerEmployerIdPensionPensionIdRevisions: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Pension/{PensionId}/Revisions',
      tags: ['Pension'],
      summary: 'Get all pension revisions',
      description: 'Returns links to all revisions of the pension',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), PensionId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdPensionPensionIdEffectiveDate: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Pension/{PensionId}/{EffectiveDate}',
      tags: ['Pension'],
      summary: 'Get pension by effective date.',
      description: "Returns the penion's state at the specified effective date.",
      successDescription: 'The pension object.',
    })
    .input(z.object({ EmployerId: z.string(), PensionId: z.string(), EffectiveDate: z.iso.date() }))
    .output(PensionSchema),
  deleteEmployerEmployerIdPensionPensionIdEffectiveDate: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/Pension/{PensionId}/{EffectiveDate}',
      tags: ['Pension'],
      summary: 'Delete an Pension revision matching the specified revision date.',
      description: 'Deletes the specified pension revision for the matching revision date',
      successStatus: 204,
    })
    .input(
      z.object({ EmployerId: z.string(), PensionId: z.string(), EffectiveDate: z.iso.date() }),
    ),
  getEmployerEmployerIdPensions: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Pensions',
      tags: ['Pension'],
      summary: 'Get pensions from employer.',
      description: 'Get links to all pensions for the specified employer.',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema),
  postEmployerEmployerIdPensions: oc
    .route({
      method: 'POST',
      path: '/Employer/{EmployerId}/Pensions',
      tags: ['Pension'],
      summary: 'Create a new Pension',
      description: 'Create a new pension object',
      successStatus: 201,
      successDescription: 'The link object.',
    })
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
    .output(LinkSchema),
  getEmployerEmployerIdPensionsEffectiveDate: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Pensions/{EffectiveDate}',
      tags: ['Pension'],
      summary: 'Get pensions from employer at a given effective date.',
      description: 'Get links to all pensions for the employer on specified effective date.',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdReportLineReportLineId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/ReportLine/{ReportLineId}',
      tags: ['ReportLine'],
      summary: 'Gets the specified report line from the employer',
      description: 'Returns the specified pay line from employee',
      successDescription: 'The report line object.',
    })
    .input(z.object({ EmployerId: z.string(), ReportLineId: z.string() }))
    .output(ReportLineSchema),
  getEmployerEmployerIdReportLines: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/ReportLines',
      tags: ['ReportLine'],
      summary: 'Gets the report lines from the specified employer',
      description: 'Get links to all report lines for the specified employee',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdReportingInstructionReportingInstructionId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/ReportingInstruction/{ReportingInstructionId}',
      tags: ['ReportLineInstruction'],
      summary: 'Gets the specified reporting instruction from the employer',
      description: 'Returns the specified pay instruction from employee',
      successDescription: 'The reporting instruction object.',
    })
    .input(z.object({ EmployerId: z.string(), ReportingInstructionId: z.string() }))
    .output(ReportingInstructionSchema),
  putEmployerEmployerIdReportingInstructionReportingInstructionId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}/ReportingInstruction/{ReportingInstructionId}',
      tags: ['ReportLineInstruction'],
      summary: 'Update a reporting Instruction',
      description: 'Updates the existing specified reporting instruction object',
      successDescription: 'The reporting instruction object.',
    })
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
    .output(ReportingInstructionSchema),
  deleteEmployerEmployerIdReportingInstructionReportingInstructionId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/ReportingInstruction/{ReportingInstructionId}',
      tags: ['ReportLineInstruction'],
      summary: 'Deletes a reporting instruction',
      description: 'Delete the specified reporting instruction',
      successStatus: 204,
    })
    .input(z.object({ EmployerId: z.string(), ReportingInstructionId: z.string() })),
  getEmployerEmployerIdReportingInstructions: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/ReportingInstructions',
      tags: ['ReportLineInstruction'],
      summary: 'Gets the reporting instructions from the specified employer',
      description: 'Get links to all pay instructions for the specified employee',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema),
  postEmployerEmployerIdReportingInstructions: oc
    .route({
      method: 'POST',
      path: '/Employer/{EmployerId}/ReportingInstructions',
      tags: ['ReportLineInstruction'],
      summary: 'Creates a new Reporting Instruction',
      description: 'Creates a new reporting instruction object',
      successStatus: 201,
      successDescription: 'The link object.',
    })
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
    .output(LinkSchema),
  getEmployerEmployerIdRevisionRevisionNumber: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Revision/{RevisionNumber}',
      tags: ['Employer'],
      summary: 'Gets the employer by revision number',
      description: 'Get the employer revision matching the specified revision number',
      successDescription: 'The employer object.',
    })
    .input(z.object({ EmployerId: z.string(), RevisionNumber: z.string() }))
    .output(EmployerSchema),
  deleteEmployerEmployerIdRevisionRevisionNumber: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/Revision/{RevisionNumber}',
      tags: ['Employer'],
      summary: 'Delete an Employer revision matching the specified revision number.',
      description: 'Deletes the specified employer revision for the matching revision number',
      successStatus: 204,
    })
    .input(z.object({ EmployerId: z.string(), RevisionNumber: z.string() })),
  getEmployerEmployerIdRevisionRevisionNumberSummary: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Revision/{RevisionNumber}/Summary',
      tags: ['Employer'],
      summary: 'Gets the employer summary by revision number',
      description: 'Get the employer revision summary matching the specified revision number',
      successDescription: 'The employer summary object.',
    })
    .input(z.object({ EmployerId: z.string(), RevisionNumber: z.string() }))
    .output(EmployerSummarySchema),
  getEmployerEmployerIdRevisions: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Revisions',
      tags: ['Employer'],
      summary: 'Gets the employer revisions',
      description: 'Gets links to all the employer revisions',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdRevisionsSummary: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Revisions/Summary',
      tags: ['Employer'],
      summary: 'Get all employer revision summaries',
      description: 'Gets links to all employer revision summaries',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdRtiTransactionRtiTransactionId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/RtiTransaction/{RtiTransactionId}',
      tags: ['RTI'],
      summary: 'Get the RTI transaction',
      description: 'Returns the specified RTI transaction',
      successDescription: 'The rti transaction base object.',
    })
    .input(z.object({ EmployerId: z.string(), RtiTransactionId: z.string() }))
    .output(RtiTransactionBaseSchema),
  deleteEmployerEmployerIdRtiTransactionRtiTransactionId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/RtiTransaction/{RtiTransactionId}',
      tags: ['RTI'],
      summary: 'Delete the RTI transaction',
      description: 'Deletes the specified RTI transaction',
    })
    .input(z.object({ EmployerId: z.string(), RtiTransactionId: z.string() })),
  getEmployerEmployerIdRtiTransactionRtiTransactionIdSummary: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/RtiTransaction/{RtiTransactionId}/Summary',
      tags: ['RTI'],
      summary: 'Get the RTI transaction summary',
      description: 'Returns the specified RTI transaction summary data excluding some poroperties',
      successDescription: 'The rti transaction base object.',
    })
    .input(z.object({ EmployerId: z.string(), RtiTransactionId: z.string() }))
    .output(RtiTransactionBaseSchema),
  getEmployerEmployerIdRtiTransactionRtiTransactionIdTagTagId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/RtiTransaction/{RtiTransactionId}/Tag/{TagId}',
      tags: ['Tagging'],
      summary: 'Get RTI transaction tag',
      description: 'Gets the tag from the RTI transaction',
      successDescription: 'The tag object.',
    })
    .input(z.object({ EmployerId: z.string(), RtiTransactionId: z.string(), TagId: z.string() }))
    .output(TagSchema),
  putEmployerEmployerIdRtiTransactionRtiTransactionIdTagTagId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}/RtiTransaction/{RtiTransactionId}/Tag/{TagId}',
      tags: ['Tagging'],
      summary: 'Insert RTI transaction tag',
      description: 'Inserts a new tag on the RTI transaction',
      successDescription: 'The tag object.',
    })
    .input(z.object({ EmployerId: z.string(), RtiTransactionId: z.string(), TagId: z.string() }))
    .output(TagSchema),
  deleteEmployerEmployerIdRtiTransactionRtiTransactionIdTagTagId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/RtiTransaction/{RtiTransactionId}/Tag/{TagId}',
      tags: ['Tagging'],
      summary: 'Delete RTI transaction tag',
      description: 'Deletes a tag from the RTI transaction',
    })
    .input(z.object({ EmployerId: z.string(), RtiTransactionId: z.string(), TagId: z.string() })),
  getEmployerEmployerIdRtiTransactionRtiTransactionIdTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/RtiTransaction/{RtiTransactionId}/Tags',
      tags: ['Tagging'],
      summary: 'Get all tags from RTI transaction',
      description: 'Gets all the tags from the RTI transaction',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), RtiTransactionId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdRtiTransactions: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/RtiTransactions',
      tags: ['RTI'],
      summary: 'Get all RTI transactions for the employer',
      description: 'Get links for all RTI transactions for the specified employer',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdRtiTransactionsSummary: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/RtiTransactions/Summary',
      tags: ['RTI'],
      summary: 'Get all RTI transaction summaries for the employer',
      description: 'Get links for all RTI transaction summaries for the specified employer',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdRtiTransactionsTagTagId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/RtiTransactions/Tag/{TagId}',
      tags: ['Tagging', 'RTI'],
      summary: 'Get RTI transactions with tag',
      description: 'Gets the RTI transactions with the tag',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), TagId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdRtiTransactionsTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/RtiTransactions/Tags',
      tags: ['Tagging', 'RTI'],
      summary: 'Get all RTI transaction tags',
      description: 'Gets all the RTI transaction tags',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdSecretSecretId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Secret/{SecretId}',
      tags: ['Employer'],
      summary: 'Get employer secret',
      description: 'Get the public visible employer secret object',
      successDescription: 'The employer secret object.',
    })
    .input(z.object({ EmployerId: z.string(), SecretId: z.string() }))
    .output(EmployerSecretSchema),
  putEmployerEmployerIdSecretSecretId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}/Secret/{SecretId}',
      tags: ['Employer'],
      summary: 'Create a new employer secret',
      description: 'Create / update an employer secret at the given resource location',
      successStatus: 201,
      successDescription: 'The employer secret object.',
    })
    .input(z.object({ EmployerId: z.string(), SecretId: z.string() }))
    .output(EmployerSecretSchema),
  deleteEmployerEmployerIdSecretSecretId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/Secret/{SecretId}',
      tags: ['Employer'],
      summary: 'Deletes employer secret',
      description: 'Deletes an employer secret from the given resource location',
      successStatus: 204,
    })
    .input(z.object({ EmployerId: z.string(), SecretId: z.string() })),
  getEmployerEmployerIdSecrets: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Secrets',
      tags: ['Employer'],
      summary: 'Get all employer secret links',
      description: 'Get all the employer secret links',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema),
  postEmployerEmployerIdSecrets: oc
    .route({
      method: 'POST',
      path: '/Employer/{EmployerId}/Secrets',
      tags: ['Employer'],
      summary: 'Create a new employer secret',
      description: 'Create new employer secret using auto generated resource location key',
      successStatus: 201,
      successDescription: 'The link object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkSchema),
  getEmployerEmployerIdSubContractorSubContractorId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}',
      tags: ['SubContractor'],
      summary: 'Get sub contractor from employer',
      description: 'Gets the specified sub contractor from employer.',
      successDescription: 'The sub contractor object.',
    })
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string() }))
    .output(SubContractorSchema),
  putEmployerEmployerIdSubContractorSubContractorId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}',
      tags: ['SubContractor'],
      summary: 'Updates the sub contractor',
      description: 'Updates the existing specified sub contractor object',
      successDescription: 'The sub contractor object.',
    })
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
    .output(SubContractorSchema),
  deleteEmployerEmployerIdSubContractorSubContractorId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}',
      tags: ['SubContractor'],
      summary: 'Delete an sub contractor',
      description: 'Delete the specified sub contractor',
      successStatus: 204,
    })
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string() })),
  patchEmployerEmployerIdSubContractorSubContractorId: oc
    .route({
      method: 'PATCH',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}',
      tags: ['SubContractor'],
      summary: 'Patches the sub contractor',
      description: 'Patches the specified sub contractor with the supplied values',
      successDescription: 'The sub contractor object.',
    })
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
    .output(SubContractorSchema),
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/CisInstruction/{CisInstructionId}',
      tags: ['CIS'],
      summary: 'Get CIS instruction from sub contractor',
      description: 'Gets the specified CIS instruction from sub contractor.',
      successDescription: 'The cis instruction object.',
    })
    .input(
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        CisInstructionId: z.string(),
      }),
    )
    .output(CisInstructionSchema),
  putEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/CisInstruction/{CisInstructionId}',
      tags: ['CIS'],
      summary: 'Updates the CIS instruction',
      description: 'Insert or update existing CIS instruction object',
      successDescription: 'The cis instruction object.',
    })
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
    .output(CisInstructionSchema),
  deleteEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/CisInstruction/{CisInstructionId}',
      tags: ['CIS'],
      summary: 'Delete a CIS instruction',
      description: 'Delete the specified CIS instruction',
      successStatus: 204,
    })
    .input(
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        CisInstructionId: z.string(),
      }),
    ),
  patchEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionId: oc
    .route({
      method: 'PATCH',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/CisInstruction/{CisInstructionId}',
      tags: ['CIS'],
      summary: 'Patches the CIS instruction',
      description: 'Update an existing CIS instruction object',
      successDescription: 'The cis instruction object.',
    })
    .input(
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        CisInstructionId: z.string(),
      }),
    )
    .output(CisInstructionSchema),
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagTagId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/CisInstruction/{CisInstructionId}/Tag/{TagId}',
      tags: ['Tagging', 'CIS'],
      summary: 'Get CIS instruction tag',
      description: 'Gets the tag from the CIS instruction',
      successDescription: 'The tag object.',
    })
    .input(
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        CisInstructionId: z.string(),
        TagId: z.string(),
      }),
    )
    .output(TagSchema),
  putEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagTagId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/CisInstruction/{CisInstructionId}/Tag/{TagId}',
      tags: ['Tagging', 'CIS'],
      summary: 'Insert CIS instruction tag',
      description: 'Inserts a new tag on the CIS instruction',
      successDescription: 'The tag object.',
    })
    .input(
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        CisInstructionId: z.string(),
        TagId: z.string(),
      }),
    )
    .output(TagSchema),
  deleteEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagTagId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/CisInstruction/{CisInstructionId}/Tag/{TagId}',
      tags: ['Tagging', 'CIS'],
      summary: 'Delete CIS instruction tag',
      description: 'Deletes a tag from the CIS instruction',
    })
    .input(
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        CisInstructionId: z.string(),
        TagId: z.string(),
      }),
    ),
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/CisInstruction/{CisInstructionId}/Tags',
      tags: ['Tagging', 'CIS'],
      summary: 'Get all tags from the CIS instruction',
      description: 'Gets all the tags from the CIS instruction',
      successDescription: 'The link collection object.',
    })
    .input(
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        CisInstructionId: z.string(),
      }),
    )
    .output(LinkCollectionSchema),
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructions: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/CisInstructions',
      tags: ['CIS'],
      summary: 'Get CIS instructions from sub contractor.',
      description: 'Get links to all CIS instructions for the specified sub contractor.',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string() }))
    .output(LinkCollectionSchema),
  postEmployerEmployerIdSubContractorSubContractorIdCisInstructions: oc
    .route({
      method: 'POST',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/CisInstructions',
      tags: ['CIS'],
      summary: 'Create a new CIS instruction',
      description: 'Create a new CIS instruction object',
      successStatus: 201,
      successDescription: 'The link object.',
    })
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
    .output(LinkSchema),
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructionsTagTagId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/CisInstructions/Tag/{TagId}',
      tags: ['Tagging', 'CIS'],
      summary: 'Get CIS instructions with tag',
      description: 'Gets the CIS instruction with the tag',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string(), TagId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructionsTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/CisInstructions/Tags',
      tags: ['Tagging', 'CIS'],
      summary: 'Get all CIS instruction tags',
      description: 'Gets all the CIS instruction tags',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/CisLine/{CisLineId}',
      tags: ['CIS'],
      summary: 'Get CIS line from sub contractor',
      description: 'Gets the specified CIS line from sub contractor.',
      successDescription: 'The cis line object.',
    })
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string(), CisLineId: z.string() }))
    .output(CisLineSchema),
  deleteEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/CisLine/{CisLineId}',
      tags: ['CIS'],
      summary: 'Delete a CIS line',
      description: 'Delete the specified CIS line',
      successStatus: 204,
    })
    .input(
      z.object({ EmployerId: z.string(), SubContractorId: z.string(), CisLineId: z.string() }),
    ),
  getEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagTagId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/CisLine/{CisLineId}/Tag/{TagId}',
      tags: ['Tagging', 'CIS'],
      summary: 'Get CIS line tag',
      description: 'Gets the tag from the CIS line',
      successDescription: 'The tag object.',
    })
    .input(
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        CisLineId: z.string(),
        TagId: z.string(),
      }),
    )
    .output(TagSchema),
  putEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagTagId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/CisLine/{CisLineId}/Tag/{TagId}',
      tags: ['Tagging', 'CIS'],
      summary: 'Insert CIS line tag',
      description: 'Inserts a new tag on the CIS line',
      successDescription: 'The tag object.',
    })
    .input(
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        CisLineId: z.string(),
        TagId: z.string(),
      }),
    )
    .output(TagSchema),
  deleteEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagTagId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/CisLine/{CisLineId}/Tag/{TagId}',
      tags: ['Tagging', 'CIS'],
      summary: 'Delete CIS line tag',
      description: 'Deletes a tag from the CIS line',
    })
    .input(
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        CisLineId: z.string(),
        TagId: z.string(),
      }),
    ),
  getEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/CisLine/{CisLineId}/Tags',
      tags: ['Tagging', 'CIS'],
      summary: 'Get all tags from the CIS line',
      description: 'Gets all the tags from the CIS line',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string(), CisLineId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdSubContractorSubContractorIdCisLines: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/CisLines',
      tags: ['CIS'],
      summary: 'Get CIS lines from sub contractor.',
      description: 'Get links to all CIS lines for the specified sub contractor.',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdSubContractorSubContractorIdCisLinesTagTagId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/CisLines/Tag/{TagId}',
      tags: ['Tagging', 'CIS'],
      summary: 'Get CIS lines with tag',
      description: 'Gets the CIS line with the tag',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string(), TagId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdSubContractorSubContractorIdCisLinesTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/CisLines/Tags',
      tags: ['Tagging', 'CIS'],
      summary: 'Get all CIS line tags',
      description: 'Gets all the CIS line tags',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdSubContractorSubContractorIdJournalLines: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/JournalLines',
      tags: ['Journals'],
      summary: 'Gets the journal Lines from the specified sub contractor',
      description: 'Get links to all journal lines for the specified sub contractor',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdSubContractorSubContractorIdRevisionRevisionNumber: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/Revision/{RevisionNumber}',
      tags: ['SubContractor'],
      summary: 'Gets the sub contractor by revision number',
      description: 'Get the sub contractor revision matching the specified revision number',
      successDescription: 'The sub contractor object.',
    })
    .input(
      z.object({ EmployerId: z.string(), SubContractorId: z.string(), RevisionNumber: z.string() }),
    )
    .output(SubContractorSchema),
  deleteEmployerEmployerIdSubContractorSubContractorIdRevisionRevisionNumber: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/Revision/{RevisionNumber}',
      tags: ['SubContractor'],
      summary: 'Delete an SubContractor revision matching the specified revision number.',
      description: 'Deletes the specified sub contractor revision for the matching revision number',
      successStatus: 204,
    })
    .input(
      z.object({ EmployerId: z.string(), SubContractorId: z.string(), RevisionNumber: z.string() }),
    ),
  getEmployerEmployerIdSubContractorSubContractorIdRevisions: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/Revisions',
      tags: ['SubContractor'],
      summary: 'Get all sub contractor revisions',
      description: 'Gets links to all the sub contractor revisions',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdSubContractorSubContractorIdTagTagId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/Tag/{TagId}',
      tags: ['Tagging', 'CIS'],
      summary: 'Get sub contractor tag',
      description: 'Gets the tag from the sub contractor',
      successDescription: 'The tag object.',
    })
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string(), TagId: z.string() }))
    .output(TagSchema),
  putEmployerEmployerIdSubContractorSubContractorIdTagTagId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/Tag/{TagId}',
      tags: ['Tagging', 'CIS'],
      summary: 'Insert sub contractor tag',
      description: 'Inserts a new tag on the sub contractor',
      successDescription: 'The tag object.',
    })
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string(), TagId: z.string() }))
    .output(TagSchema),
  deleteEmployerEmployerIdSubContractorSubContractorIdTagTagId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/Tag/{TagId}',
      tags: ['Tagging', 'CIS'],
      summary: 'Delete sub contractor tag',
      description: 'Deletes a tag from the sub contractor',
    })
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string(), TagId: z.string() })),
  getEmployerEmployerIdSubContractorSubContractorIdTagTagIdEffectiveDate: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/Tag/{TagId}/{EffectiveDate}',
      tags: ['Tagging', 'CIS'],
      summary: 'Get sub contractor revision tag',
      description: 'Gets the tag from the sub contractor revision',
      successDescription: 'The tag object.',
    })
    .input(
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        TagId: z.string(),
        EffectiveDate: z.iso.date(),
      }),
    )
    .output(TagSchema),
  getEmployerEmployerIdSubContractorSubContractorIdTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/Tags',
      tags: ['Tagging', 'CIS'],
      summary: 'Get all tags from the sub contractor',
      description: 'Gets all the tags from the sub contractor',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), SubContractorId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdSubContractorSubContractorIdTagsEffectiveDate: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/Tags/{EffectiveDate}',
      tags: ['Tagging', 'CIS'],
      summary: 'Get all sub contractor revision tags',
      description: 'Gets all the tags from the sub contractor revision',
      successDescription: 'The link collection object.',
    })
    .input(
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        EffectiveDate: z.iso.date(),
      }),
    )
    .output(LinkCollectionSchema),
  getEmployerEmployerIdSubContractorSubContractorIdEffectiveDate: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/{EffectiveDate}',
      tags: ['SubContractor'],
      summary: 'Get sub contractor by effective date.',
      description: "Returns the sub contractor's state at the specified effective date.",
      successDescription: 'The sub contractor object.',
    })
    .input(
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        EffectiveDate: z.iso.date(),
      }),
    )
    .output(SubContractorSchema),
  deleteEmployerEmployerIdSubContractorSubContractorIdEffectiveDate: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/{EffectiveDate}',
      tags: ['SubContractor'],
      summary: 'Delete an sub contractor revision matching the specified revision date.',
      description: 'Deletes the specified sub contractor revision for the matching revision date',
      successStatus: 204,
    })
    .input(
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        EffectiveDate: z.iso.date(),
      }),
    ),
  getEmployerEmployerIdSubContractors: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/SubContractors',
      tags: ['SubContractor'],
      summary: 'Get sub contractors from employer.',
      description: 'Get links to all sub contractors for the specified employer.',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema),
  postEmployerEmployerIdSubContractors: oc
    .route({
      method: 'POST',
      path: '/Employer/{EmployerId}/SubContractors',
      tags: ['SubContractor'],
      summary: 'Create a new sub contractor',
      description: 'Create a new sub contractor object',
      successStatus: 201,
      successDescription: 'The link object.',
    })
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
    .output(LinkSchema),
  getEmployerEmployerIdSubContractorsTagTagId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/SubContractors/Tag/{TagId}',
      tags: ['Tagging', 'CIS'],
      summary: 'Get sub contractors with tag',
      description: 'Gets the sub contractor with the tag',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), TagId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdSubContractorsTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/SubContractors/Tags',
      tags: ['Tagging', 'CIS'],
      summary: 'Get all sub contractor tags',
      description: 'Gets all the sub contractor tags',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdSubContractorsEffectiveDate: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/SubContractors/{EffectiveDate}',
      tags: ['SubContractor'],
      summary: 'Get sub contractors from employer at a given effective date.',
      description: 'Get links to all sub contractors for the employer on specified effective date.',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdSummary: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Summary',
      tags: ['Employer'],
      summary: 'Get employer summary',
      description: 'Gets the specified employer summary data.',
      successDescription: 'The employer summary object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(EmployerSummarySchema),
  getEmployerEmployerIdTagTagId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Tag/{TagId}',
      tags: ['Tagging'],
      summary: 'Get employer tag',
      description: 'Gets the tag from the employer',
      successDescription: 'The tag object.',
    })
    .input(z.object({ EmployerId: z.string(), TagId: z.string() }))
    .output(TagSchema),
  putEmployerEmployerIdTagTagId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}/Tag/{TagId}',
      tags: ['Tagging'],
      summary: 'Insert employer tag',
      description: 'Inserts a new tag on the employer',
      successDescription: 'The tag object.',
    })
    .input(z.object({ EmployerId: z.string(), TagId: z.string() }))
    .output(TagSchema),
  deleteEmployerEmployerIdTagTagId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/Tag/{TagId}',
      tags: ['Tagging'],
      summary: 'Delete employer tag',
      description: 'Deletes a tag from the employer',
    })
    .input(z.object({ EmployerId: z.string(), TagId: z.string() })),
  getEmployerEmployerIdTagTagIdEffectiveDate: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Tag/{TagId}/{EffectiveDate}',
      tags: ['Tagging'],
      summary: 'Get employer revision tag',
      description: 'Gets the tag from the employer revision',
      successDescription: 'The tag object.',
    })
    .input(z.object({ EmployerId: z.string(), TagId: z.string(), EffectiveDate: z.iso.date() }))
    .output(TagSchema),
  getEmployerEmployerIdTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Tags',
      tags: ['Tagging'],
      summary: 'Get all employer tags',
      description: 'Gets all the tags from the employer',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdTagsEffectiveDate: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Tags/{EffectiveDate}',
      tags: ['Tagging'],
      summary: 'Get all employer revision tags',
      description: 'Gets all the tags from the employer revision',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/ThirdPartyTransaction/{ThirdPartyTransactionId}',
      tags: ['ThirdPartyTransmission'],
      summary: 'Get a third party transaction',
      description: 'Get a third party transaction',
      successDescription: 'The third party transaction object.',
    })
    .input(z.object({ EmployerId: z.string(), ThirdPartyTransactionId: z.string() }))
    .output(ThirdPartyTransactionSchema),
  deleteEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/ThirdPartyTransaction/{ThirdPartyTransactionId}',
      tags: ['ThirdPartyTransmission'],
      summary: 'Delete third party transaction',
      description: 'Deletes a third party transaction record from the given resource location',
      successStatus: 204,
    })
    .input(z.object({ EmployerId: z.string(), ThirdPartyTransactionId: z.string() })),
  getEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagTagId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/ThirdPartyTransaction/{ThirdPartyTransactionId}/Tag/{TagId}',
      tags: ['Tagging', 'ThirdPartyTransaction'],
      summary: 'Get third party transaction tag',
      description: 'Gets a tag from the third party transaction',
      successDescription: 'The tag object.',
    })
    .input(
      z.object({ EmployerId: z.string(), ThirdPartyTransactionId: z.string(), TagId: z.string() }),
    )
    .output(TagSchema),
  putEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagTagId: oc
    .route({
      method: 'PUT',
      path: '/Employer/{EmployerId}/ThirdPartyTransaction/{ThirdPartyTransactionId}/Tag/{TagId}',
      tags: ['Tagging', 'ThirdPartyTransaction'],
      summary: 'insert third party transaction tag',
      description: 'Inserts a tag on the third party transaction',
      successDescription: 'The tag object.',
    })
    .input(
      z.object({ EmployerId: z.string(), ThirdPartyTransactionId: z.string(), TagId: z.string() }),
    )
    .output(TagSchema),
  deleteEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagTagId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/ThirdPartyTransaction/{ThirdPartyTransactionId}/Tag/{TagId}',
      tags: ['Tagging', 'ThirdPartyTransaction'],
      summary: 'Delete third party transaction tag',
      description: 'Deletes a tag from the third party transaction',
    })
    .input(
      z.object({ EmployerId: z.string(), ThirdPartyTransactionId: z.string(), TagId: z.string() }),
    ),
  getEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/ThirdPartyTransaction/{ThirdPartyTransactionId}/Tags',
      tags: ['Tagging', 'ThirdPartyTransaction'],
      summary: 'Get tags from third party transaction',
      description: 'Gets all tags from the third party transaction',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), ThirdPartyTransactionId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdThirdPartyTransactions: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/ThirdPartyTransactions',
      tags: ['ThirdPartyTransmission'],
      summary: 'Get all third party transaction links',
      description: 'Get all third party transaction links',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdThirdPartyTransactionsTagTagId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/ThirdPartyTransactions/Tag/{TagId}',
      tags: ['Tagging', 'ThirdPartyTransaction'],
      summary: 'Get links to tagged third party transactions',
      description: 'Gets the third party transactions with the specified tag',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string(), TagId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdThirdPartyTransactionsTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/ThirdPartyTransactions/Tags',
      tags: ['Tagging', 'ThirdPartyTransaction'],
      summary: 'Get all third party transaction tags',
      description: 'Gets all the third party transaction tags',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployerEmployerIdEffectiveDate: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/{EffectiveDate}',
      tags: ['Employer'],
      summary: 'Gets the employer at the specified effective',
      description: "Returns the employer's state at the specified effective date.",
      successDescription: 'The employer object.',
    })
    .input(z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() }))
    .output(EmployerSchema),
  deleteEmployerEmployerIdEffectiveDate: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/{EffectiveDate}',
      tags: ['Employer'],
      summary: 'Delete an Employer revision matching the specified revision date.',
      description: 'Deletes the specified employer revision for the matching revision date',
      successStatus: 204,
    })
    .input(z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() })),
  getEmployerEmployerIdEffectiveDateSummary: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/{EffectiveDate}/Summary',
      tags: ['Employer'],
      summary: 'Get employer summary by effective date.',
      description: 'Gets the employer summary for the specified effective date.',
      successDescription: 'The employer summary object.',
    })
    .input(z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() }))
    .output(EmployerSummarySchema),
  getEmployers: oc
    .route({
      method: 'GET',
      path: '/Employers',
      tags: ['Employer'],
      summary: 'Gets all employers',
      description: 'Gets links to all employers contained under the authorised application scope',
      successDescription: 'The link collection object.',
    })
    .output(LinkCollectionSchema),
  postEmployers: oc
    .route({
      method: 'POST',
      path: '/Employers',
      tags: ['Employer'],
      summary: 'Create a new Employer',
      description: 'Create a new employer object',
      successStatus: 201,
      successDescription: 'The link object.',
    })
    .input(EmployerSchema)
    .output(LinkSchema),
  getEmployersSummary: oc
    .route({
      method: 'GET',
      path: '/Employers/Summary',
      tags: ['Employer'],
      summary: 'Get employer summaries.',
      description: 'Get links to all employer summaries.',
      successDescription: 'The link collection object.',
    })
    .output(LinkCollectionSchema),
  getEmployersTagTagId: oc
    .route({
      method: 'GET',
      path: '/Employers/Tag/{TagId}',
      tags: ['Tagging', 'Employer'],
      summary: 'Get employers with tag',
      description: 'Gets the employers with the tag',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ TagId: z.string() }))
    .output(LinkCollectionSchema),
  getEmployersTags: oc
    .route({
      method: 'GET',
      path: '/Employers/Tags',
      tags: ['Tagging', 'Employer'],
      summary: 'Get all employer tags',
      description: 'Gets all the employer tags',
      successDescription: 'The link collection object.',
    })
    .output(LinkCollectionSchema),
  getEmployersEffectiveDate: oc
    .route({
      method: 'GET',
      path: '/Employers/{EffectiveDate}',
      tags: ['Employer'],
      summary: 'Gets all employers at the specified effective date',
      description:
        'Gets links to all employers contained under the authorised application scope for the specified effective date.',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EffectiveDate: z.iso.date() }))
    .output(LinkCollectionSchema),
  getEmployersEffectiveDateSummary: oc
    .route({
      method: 'GET',
      path: '/Employers/{EffectiveDate}/Summary',
      tags: ['Employer'],
      summary: 'Get employer summaries at a given effective date.',
      description: 'Get links to all employer summaries on specified effective date.',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ EffectiveDate: z.iso.date() }))
    .output(LinkCollectionSchema),
  getHealthcheck: oc
    .route({
      method: 'GET',
      path: '/Healthcheck',
      tags: ['Healthcheck'],
      summary: 'Get health check status',
      description: 'Returns the health status of the application',
      successDescription: 'The health check object.',
    })
    .output(HealthCheckSchema),
  getJobsBatch: oc
    .route({
      method: 'GET',
      path: '/Jobs/Batch',
      tags: ['Jobs'],
      summary: 'Get all Batch jobs',
      description: 'Gets all the Batch jobs',
      successDescription: 'The link collection object.',
    })
    .output(LinkCollectionSchema),
  postJobsBatch: oc
    .route({
      method: 'POST',
      path: '/Jobs/Batch',
      tags: ['Jobs'],
      summary: 'Create new Batch job',
      description: 'Adds a new Batch job to the queue and returns the job info',
      successStatus: 201,
      successDescription: 'The link object.',
    })
    .input(BatchJobInstructionSchema)
    .output(LinkSchema),
  deleteJobsBatchJobId: oc
    .route({
      method: 'DELETE',
      path: '/Jobs/Batch/{JobId}',
      tags: ['Jobs'],
      summary: 'Delete the Batch job',
      description: 'Deletes the the Batch job',
    })
    .input(z.object({ JobId: z.string() })),
  getJobsBatchJobIdInfo: oc
    .route({
      method: 'GET',
      path: '/Jobs/Batch/{JobId}/Info',
      tags: ['Jobs'],
      summary: 'Get the Batch job information',
      description: 'Return the the Batch job information',
      successDescription: 'The job info object.',
    })
    .input(z.object({ JobId: z.string() }))
    .output(JobInfoSchema),
  getJobsBatchJobIdProgress: oc
    .route({
      method: 'GET',
      path: '/Jobs/Batch/{JobId}/Progress',
      tags: ['Jobs'],
      summary: 'Get the Batch job progress',
      description: 'Return the the Batch job progress',
      successDescription: 'The current progress of the job expressed as a percentage',
    })
    .input(z.object({ JobId: z.string() })),
  getJobsBatchJobIdStatus: oc
    .route({
      method: 'GET',
      path: '/Jobs/Batch/{JobId}/Status',
      tags: ['Jobs'],
      summary: 'Get the Batch job status',
      description: 'Return the the Batch job status',
      successDescription: 'The current status of the job',
    })
    .input(z.object({ JobId: z.string() })),
  getJobsCis: oc
    .route({
      method: 'GET',
      path: '/Jobs/Cis',
      tags: ['Jobs'],
      summary: 'Get all CIS jobs',
      description: 'Gets all the CIS jobs',
      successDescription: 'The link collection object.',
    })
    .output(LinkCollectionSchema),
  postJobsCis: oc
    .route({
      method: 'POST',
      path: '/Jobs/Cis',
      tags: ['Jobs'],
      summary: 'Create new CIS job',
      description: 'Adds a new CIS job to the queue and returns the job info',
      successStatus: 201,
      successDescription: 'The link object.',
    })
    .input(CisJobInstructionBaseSchema)
    .output(LinkSchema),
  deleteJobsCisJobId: oc
    .route({
      method: 'DELETE',
      path: '/Jobs/Cis/{JobId}',
      tags: ['Jobs'],
      summary: 'Delete the CIS job',
      description: 'Deletes the the CIS job',
    })
    .input(z.object({ JobId: z.string() })),
  getJobsCisJobIdInfo: oc
    .route({
      method: 'GET',
      path: '/Jobs/Cis/{JobId}/Info',
      tags: ['Jobs'],
      summary: 'Get the CIS job information',
      description: 'Return the the CIS job information',
      successDescription: 'The job info object.',
    })
    .input(z.object({ JobId: z.string() }))
    .output(JobInfoSchema),
  getJobsCisJobIdProgress: oc
    .route({
      method: 'GET',
      path: '/Jobs/Cis/{JobId}/Progress',
      tags: ['Jobs'],
      summary: 'Get the CIS job progress',
      description: 'Return the the CIS job progress',
      successDescription: 'The current progress of the job expressed as a percentage',
    })
    .input(z.object({ JobId: z.string() })),
  getJobsCisJobIdStatus: oc
    .route({
      method: 'GET',
      path: '/Jobs/Cis/{JobId}/Status',
      tags: ['Jobs'],
      summary: 'Get the CIS job status',
      description: 'Return the the CIS job status',
      successDescription: 'The current status of the job',
    })
    .input(z.object({ JobId: z.string() })),
  getJobsDps: oc
    .route({
      method: 'GET',
      path: '/Jobs/Dps',
      tags: ['Jobs'],
      summary: 'Get all DPS jobs',
      description: 'Gets all the DPS jobs',
      successDescription: 'The link collection object.',
    })
    .output(LinkCollectionSchema),
  postJobsDps: oc
    .route({
      method: 'POST',
      path: '/Jobs/Dps',
      tags: ['Jobs'],
      summary: 'Create new DPS job',
      description: 'Creates the new DPS job to the queue and returns the job info',
      successStatus: 201,
      successDescription: 'The link object.',
    })
    .input(DpsJobInstructionSchema)
    .output(LinkSchema),
  deleteJobsDpsJobId: oc
    .route({
      method: 'DELETE',
      path: '/Jobs/Dps/{JobId}',
      tags: ['Jobs'],
      summary: 'Delete the DPS job',
      description: 'Deletes the the DPS job',
    })
    .input(z.object({ JobId: z.string() })),
  getJobsDpsJobIdInfo: oc
    .route({
      method: 'GET',
      path: '/Jobs/Dps/{JobId}/Info',
      tags: ['Jobs'],
      summary: 'Get the DPS job information',
      description: 'Return the the DPS job information',
      successDescription: 'The job info object.',
    })
    .input(z.object({ JobId: z.string() }))
    .output(JobInfoSchema),
  getJobsDpsJobIdProgress: oc
    .route({
      method: 'GET',
      path: '/Jobs/Dps/{JobId}/Progress',
      tags: ['Jobs'],
      summary: 'Get the DPS job progress',
      description: 'Return the the DPS job progress',
      successDescription: 'The current progress of the job expressed as a percentage',
    })
    .input(z.object({ JobId: z.string() })),
  getJobsDpsJobIdStatus: oc
    .route({
      method: 'GET',
      path: '/Jobs/Dps/{JobId}/Status',
      tags: ['Jobs'],
      summary: 'Get the DPS job status',
      description: 'Return the the DPS job status',
      successDescription: 'The current status of the job',
    })
    .input(z.object({ JobId: z.string() })),
  getJobsEmployerEmployerId: oc
    .route({
      method: 'GET',
      path: '/Jobs/Employer/{EmployerId}',
      tags: ['Jobs'],
      summary: 'Gets all jobs relating to the employer.',
      description: 'Returns all job information objects for the specified employer.',
      successDescription: 'The serialised array of JobInfo objects',
    })
    .input(z.object({ EmployerId: z.string() }))
    .output(z.file()),
  getJobsPayRuns: oc
    .route({
      method: 'GET',
      path: '/Jobs/PayRuns',
      tags: ['Jobs'],
      summary: 'Get all PayRun jobs',
      description: 'Gets all the pay run jobs',
      successDescription: 'The link collection object.',
    })
    .output(LinkCollectionSchema),
  postJobsPayRuns: oc
    .route({
      method: 'POST',
      path: '/Jobs/PayRuns',
      tags: ['Jobs'],
      summary: 'Create new PayRun job',
      description: 'Creates the new pay run job to the queue and returns the job info',
      successStatus: 201,
      successDescription: 'The link object.',
    })
    .input(PayRunJobInstructionSchema)
    .output(LinkSchema),
  deleteJobsPayRunsJobId: oc
    .route({
      method: 'DELETE',
      path: '/Jobs/PayRuns/{JobId}',
      tags: ['Jobs'],
      summary: 'Delete the pay run job',
      description: 'Deletes the the payrun job',
    })
    .input(z.object({ JobId: z.string() })),
  getJobsPayRunsJobIdInfo: oc
    .route({
      method: 'GET',
      path: '/Jobs/PayRuns/{JobId}/Info',
      tags: ['Jobs'],
      summary: 'Get the pay run job information',
      description: 'Return the the payrun job information',
      successDescription: 'The job info object.',
    })
    .input(z.object({ JobId: z.string() }))
    .output(JobInfoSchema),
  getJobsPayRunsJobIdProgress: oc
    .route({
      method: 'GET',
      path: '/Jobs/PayRuns/{JobId}/Progress',
      tags: ['Jobs'],
      summary: 'Get the pay run job progress',
      description: 'Return the the payrun job progress',
      successDescription: 'The current progress of the job expressed as a percentage',
    })
    .input(z.object({ JobId: z.string() })),
  getJobsPayRunsJobIdStatus: oc
    .route({
      method: 'GET',
      path: '/Jobs/PayRuns/{JobId}/Status',
      tags: ['Jobs'],
      summary: 'Get the pay run job status',
      description: 'Return the the payrun job status',
      successDescription: 'The current status of the job',
    })
    .input(z.object({ JobId: z.string() })),
  getJobsRti: oc
    .route({
      method: 'GET',
      path: '/Jobs/Rti',
      tags: ['Jobs'],
      summary: 'Get all RTI jobs',
      description: 'Gets all the RTI jobs',
      successDescription: 'The link collection object.',
    })
    .output(LinkCollectionSchema),
  postJobsRti: oc
    .route({
      method: 'POST',
      path: '/Jobs/Rti',
      tags: ['Jobs'],
      summary: 'Create new RTI job',
      description: 'Creates the new RTI job to the queue and returns the job info',
      successStatus: 201,
      successDescription: 'The link object.',
    })
    .input(RtiJobInstructionSchema)
    .output(LinkSchema),
  deleteJobsRtiJobId: oc
    .route({
      method: 'DELETE',
      path: '/Jobs/Rti/{JobId}',
      tags: ['Jobs'],
      summary: 'Delete the RTI job',
      description: 'Deletes the the RTI job',
    })
    .input(z.object({ JobId: z.string() })),
  getJobsRtiJobIdInfo: oc
    .route({
      method: 'GET',
      path: '/Jobs/Rti/{JobId}/Info',
      tags: ['Jobs'],
      summary: 'Get the RTI job information',
      description: 'Return the the RTI job information',
      successDescription: 'The job info object.',
    })
    .input(z.object({ JobId: z.string() }))
    .output(JobInfoSchema),
  getJobsRtiJobIdProgress: oc
    .route({
      method: 'GET',
      path: '/Jobs/Rti/{JobId}/Progress',
      tags: ['Jobs'],
      summary: 'Get the RTI job progress',
      description: 'Return the the RTI job progress',
      successDescription: 'The current progress of the job expressed as a percentage',
    })
    .input(z.object({ JobId: z.string() })),
  getJobsRtiJobIdStatus: oc
    .route({
      method: 'GET',
      path: '/Jobs/Rti/{JobId}/Status',
      tags: ['Jobs'],
      summary: 'Get the RTI job status',
      description: 'Return the the RTI job status',
      successDescription: 'The current status of the job',
    })
    .input(z.object({ JobId: z.string() })),
  getJobsThirdParty: oc
    .route({
      method: 'GET',
      path: '/Jobs/ThirdParty',
      tags: ['Jobs'],
      summary: 'Get all Third Party jobs',
      description: 'Gets all the Third Party jobs',
      successDescription: 'The link collection object.',
    })
    .output(LinkCollectionSchema),
  postJobsThirdParty: oc
    .route({
      method: 'POST',
      path: '/Jobs/ThirdParty',
      tags: ['Jobs'],
      summary: 'Create new Third Party job',
      description: 'Adds a new Third Party job to the queue and returns the job info',
      successStatus: 201,
      successDescription: 'The link object.',
    })
    .input(ThirdPartyJobInstructionSchema)
    .output(LinkSchema),
  deleteJobsThirdPartyJobId: oc
    .route({
      method: 'DELETE',
      path: '/Jobs/ThirdParty/{JobId}',
      tags: ['Jobs'],
      summary: 'Delete the Third Party job',
      description: 'Deletes the the Third Party job',
      successStatus: 204,
    })
    .input(z.object({ JobId: z.string() })),
  getJobsThirdPartyJobIdInfo: oc
    .route({
      method: 'GET',
      path: '/Jobs/ThirdParty/{JobId}/Info',
      tags: ['Jobs'],
      summary: 'Get the Third Party job information',
      description: 'Return the the Third Party job information',
      successDescription: 'The job info object.',
    })
    .input(z.object({ JobId: z.string() }))
    .output(JobInfoSchema),
  getJobsThirdPartyJobIdProgress: oc
    .route({
      method: 'GET',
      path: '/Jobs/ThirdParty/{JobId}/Progress',
      tags: ['Jobs'],
      summary: 'Get the Third Party job progress',
      description: 'Return the the Third Party job progress',
      successDescription: 'The current progress of the job expressed as a percentage',
    })
    .input(z.object({ JobId: z.string() })),
  getJobsThirdPartyJobIdStatus: oc
    .route({
      method: 'GET',
      path: '/Jobs/ThirdParty/{JobId}/Status',
      tags: ['Jobs'],
      summary: 'Get the Third Party job status',
      description: 'Return the the Third Party job status',
      successDescription: 'The current status of the job',
    })
    .input(z.object({ JobId: z.string() })),
  getJournalInstructionJournalInstructionId: oc
    .route({
      method: 'GET',
      path: '/JournalInstruction/{JournalInstructionId}',
      tags: ['Journals'],
      summary: 'Gets the Journal instructions template for the application',
      description: 'Retrurns the specified journal instruction from the application',
      successDescription: 'The journal instruction object.',
    })
    .input(z.object({ JournalInstructionId: z.string() }))
    .output(JournalInstructionSchema),
  putJournalInstructionJournalInstructionId: oc
    .route({
      method: 'PUT',
      path: '/JournalInstruction/{JournalInstructionId}',
      tags: ['Journals'],
      summary: 'Update a Journal Instruction template',
      description: 'Updates the existing specified Journal instruction template object',
      successDescription: 'The journal instruction object.',
    })
    .input(z.object({ JournalInstructionId: z.string() }))
    .output(JournalInstructionSchema),
  deleteJournalInstructionJournalInstructionId: oc
    .route({
      method: 'DELETE',
      path: '/JournalInstruction/{JournalInstructionId}',
      tags: ['Journals'],
      summary: 'Deletes a Journal instruction template',
      description: 'Delete the specified Journal instruction template object',
      successStatus: 204,
    })
    .input(z.object({ JournalInstructionId: z.string() })),
  getJournalInstructions: oc
    .route({
      method: 'GET',
      path: '/JournalInstructions',
      tags: ['Journals'],
      summary: 'Gets the Journal instructions templates for the application',
      description: 'Get links to all journal instruction templates for the application',
      successDescription: 'The link collection object.',
    })
    .output(LinkCollectionSchema),
  postJournalInstructions: oc
    .route({
      method: 'POST',
      path: '/JournalInstructions',
      tags: ['Journals'],
      summary: 'Creates a new Journal Instruction template',
      description: 'Creates a new Journal instruction teamplte object',
      successStatus: 201,
      successDescription: 'The link object.',
    })
    .output(LinkSchema),
  getPermissionPermissionId: oc
    .route({
      method: 'GET',
      path: '/Permission/{PermissionId}',
      tags: ['Permission'],
      summary: 'Gets the permission object',
      description: 'Gets the permission object for application',
      successDescription: 'The permission object.',
    })
    .input(z.object({ PermissionId: z.string() }))
    .output(PermissionSchema),
  putPermissionPermissionId: oc
    .route({
      method: 'PUT',
      path: '/Permission/{PermissionId}',
      tags: ['Permission'],
      summary: 'Puts permisson object',
      description: 'Puts the permission object into the specified resource location',
      successDescription: 'The permission object.',
    })
    .input(z.object({ PermissionId: z.string() }))
    .output(PermissionSchema),
  deletePermissionPermissionId: oc
    .route({
      method: 'DELETE',
      path: '/Permission/{PermissionId}',
      tags: ['Permission'],
      summary: 'Deletes the permission object',
      description: 'Deletes the permission object from the application',
    })
    .input(z.object({ PermissionId: z.string() })),
  patchPermissionPermissionId: oc
    .route({
      method: 'PATCH',
      path: '/Permission/{PermissionId}',
      tags: ['Permission'],
      summary: 'Patch permission object',
      description: 'Patch the permission object at the specified resource location',
      successDescription: 'The permission object.',
    })
    .input(z.object({ PermissionId: z.string() }))
    .output(PermissionSchema),
  getPermissionPermissionIdTagTagId: oc
    .route({
      method: 'GET',
      path: '/Permission/{PermissionId}/Tag/{TagId}',
      tags: ['Tagging', 'Permission'],
      summary: 'Get Permission tag',
      description: 'Gets a tag from the Permission',
      successDescription: 'The tag object.',
    })
    .input(z.object({ PermissionId: z.string(), TagId: z.string() }))
    .output(TagSchema),
  putPermissionPermissionIdTagTagId: oc
    .route({
      method: 'PUT',
      path: '/Permission/{PermissionId}/Tag/{TagId}',
      tags: ['Tagging', 'Permission'],
      summary: 'Insert Permission tag',
      description: 'Inserts a tag on the Permission',
      successDescription: 'The tag object.',
    })
    .input(z.object({ PermissionId: z.string(), TagId: z.string() }))
    .output(TagSchema),
  deletePermissionPermissionIdTagTagId: oc
    .route({
      method: 'DELETE',
      path: '/Permission/{PermissionId}/Tag/{TagId}',
      tags: ['Tagging', 'Permission'],
      summary: 'Delete Permission tag',
      description: 'Deletes a tag from the Permission',
    })
    .input(z.object({ PermissionId: z.string(), TagId: z.string() })),
  getPermissionPermissionIdTags: oc
    .route({
      method: 'GET',
      path: '/Permission/{PermissionId}/Tags',
      tags: ['Tagging', 'Permission'],
      summary: 'Get tags from Permission',
      description: 'Gets all tags from the Permission',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ PermissionId: z.string() }))
    .output(LinkCollectionSchema),
  getPermissions: oc
    .route({
      method: 'GET',
      path: '/Permissions',
      tags: ['Permission'],
      summary: 'Gets all permission objects',
      description: 'Gets all permission objects for application',
      successDescription: 'The link collection object.',
    })
    .output(LinkCollectionSchema),
  postPermissions: oc
    .route({
      method: 'POST',
      path: '/Permissions',
      tags: ['Permission'],
      summary: 'Post permisson object',
      description: 'Post the new permission object into the application',
      successDescription: 'The link object.',
    })
    .output(LinkSchema),
  getPermissionsTagTagId: oc
    .route({
      method: 'GET',
      path: '/Permissions/Tag/{TagId}',
      tags: ['Tagging', 'Permission'],
      summary: 'Get links to tagged Permissions',
      description: 'Gets the Permissions with the specified tag',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ TagId: z.string() }))
    .output(LinkCollectionSchema),
  getPermissionsTags: oc
    .route({
      method: 'GET',
      path: '/Permissions/Tags',
      tags: ['Tagging', 'Permission'],
      summary: 'Get all Permission tags',
      description: 'Get all tags from all Permissions',
      successDescription: 'The link collection object.',
    })
    .output(LinkCollectionSchema),
  postQuery: oc
    .route({
      method: 'POST',
      path: '/Query',
      tags: ['Query'],
      summary: 'Get the query result',
      description: 'Get the results for the specified query',
      successDescription: 'The result of the query execution',
    })
    .input(QuerySchema)
    .output(z.file()),
  getReferenceDataJournalExpressionDataTable: oc
    .route({
      method: 'GET',
      path: '/ReferenceData/JournalExpressionDataTable',
      tags: ['Reference'],
      summary: 'Gets the journal expression data schema',
      description:
        'Gets the data schema for all available journal expression values. Includes table names, column names and data types.',
      successDescription: 'The journal expression data table object.',
    })
    .output(JournalExpressionDataTableSchema),
  getReportACTPAYINSRun: oc
    .route({
      method: 'GET',
      path: '/Report/ACTPAYINS/run',
      tags: ['Reports'],
      summary: 'Runs the active pay instructions report',
      description:
        'Returns the result of the executed active pay instructions report for the given query parameters',
      successDescription: 'The result of the active pay instructions report execution',
    })
    .input(
      z.object({
        EmployerKey: z.string(),
        EmployeeKey: z.string(),
        ActiveOn: z.iso.date().exactOptional(),
        FromDate: z.iso.date(),
        ToDate: z.iso.date().exactOptional(),
        Type: z.string().exactOptional(),
      }),
    )
    .output(z.file()),
  getReportAOELIABILITYRun: oc
    .route({
      method: 'GET',
      path: '/Report/AOELIABILITY/run',
      tags: ['Reports'],
      summary: 'Runs the AOE liability report',
      description:
        'Returns the result of the executed AOE liability report for the given query parameters',
      successDescription: 'The result of the AOE liability report execution',
    })
    .input(
      z.object({
        EmployerKey: z.string(),
        PayScheduleKey: z.string(),
        TaxYear: z.string(),
        TaxPeriod: z.string().exactOptional(),
        TransformDefinitionKey: z.string().exactOptional(),
      }),
    )
    .output(z.file()),
  getReportDPSMSGRun: oc
    .route({
      method: 'GET',
      path: '/Report/DPSMSG/run',
      tags: ['Reports'],
      summary: 'Runs the DPS message report',
      description:
        'Returns the result of the executed DPS message report for the given query parameters',
      successDescription: 'The result of the DPS message report execution',
    })
    .input(
      z.object({
        EmployerKey: z.string(),
        FromDate: z.iso.date(),
        ToDate: z.iso.date().exactOptional(),
        MessageTypes: z.string().exactOptional(),
        MessageStatuses: z.string().exactOptional(),
        StartIndex: z.string().exactOptional(),
        MaxIndex: z.string().exactOptional(),
      }),
    )
    .output(z.file()),
  getReportEMPSUMRun: oc
    .route({
      method: 'GET',
      path: '/Report/EMPSUM/run',
      tags: ['Reports'],
      summary: 'Runs the employer summary report',
      description:
        'Returns the result of the employer summary report for the given query parameters',
      successDescription: 'The result of the employer summary report execution',
    })
    .input(z.object({ EmployerKey: z.string(), ContextDate: z.iso.date() }))
    .output(z.file()),
  getReportGRO2NETRun: oc
    .route({
      method: 'GET',
      path: '/Report/GRO2NET/run',
      tags: ['Reports'],
      summary: 'Runs the gross to net report',
      description:
        'Returns the result of the executed gross to net report for the given query parameters',
      successDescription: 'The result of the gross to net report execution',
    })
    .input(
      z.object({
        EmployerKey: z.string(),
        PayScheduleKey: z.string(),
        TaxYear: z.string(),
        TaxPeriod: z.string().exactOptional(),
        StartIndex: z.string().exactOptional(),
        MaxIndex: z.string().exactOptional(),
      }),
    )
    .output(z.file()),
  getReportHOLBALRun: oc
    .route({
      method: 'GET',
      path: '/Report/HOLBAL/run',
      tags: ['Reports'],
      summary: 'Runs the holiday balance report',
      description:
        'Returns the result of the executed holiday balance report for the given query parameters',
      successDescription: 'The result of the holiday balance report execution',
    })
    .input(
      z.object({
        EmployerKey: z.string(),
        HolidayYearEnd: z.iso.date(),
        EmployeeCodes: z.string().exactOptional(),
        StartIndex: z.string().exactOptional(),
        MaxIndex: z.string().exactOptional(),
      }),
    )
    .output(z.file()),
  getReportJOURNALRun: oc
    .route({
      method: 'GET',
      path: '/Report/JOURNAL/run',
      tags: ['Reports'],
      summary: 'Runs the journal report',
      description: 'Returns the result of the journal report for the given query parameters',
      successDescription: 'The result of the journal report execution',
    })
    .input(
      z.object({
        EmployerKey: z.string(),
        PayFrequency: z.string(),
        TaxYear: z.string(),
        TaxPeriod: z.string().exactOptional(),
        LedgerTarget: z.string(),
      }),
    )
    .output(z.file()),
  getReportLASTPAYDATERun: oc
    .route({
      method: 'GET',
      path: '/Report/LASTPAYDATE/run',
      tags: ['Reports'],
      summary: 'Runs the last pay date report',
      description:
        'Returns the result of the executed last pay date report for the given query parameters',
      successDescription: 'The result of the last pay date report execution',
    })
    .input(z.object({ EmployerKey: z.string(), EmployeeKey: z.string() }))
    .output(z.file()),
  getReportNETPAYRun: oc
    .route({
      method: 'GET',
      path: '/Report/NETPAY/run',
      tags: ['Reports'],
      summary: 'Runs the net pay report',
      description:
        'Returns the result of the executed net pay report for the given query parameters',
      successDescription: 'The result of the net pay report execution',
    })
    .input(
      z.object({
        EmployerKey: z.string(),
        PayScheduleKey: z.string(),
        TaxYear: z.string(),
        TaxPeriod: z.string().exactOptional(),
        StartIndex: z.string().exactOptional(),
        MaxIndex: z.string().exactOptional(),
      }),
    )
    .output(z.file()),
  getReportNEXTPERIODRun: oc
    .route({
      method: 'GET',
      path: '/Report/NEXTPERIOD/run',
      tags: ['Reports'],
      summary: 'Runs the next pay period report',
      description:
        'Returns the result of the executed next pay period report for the given query parameters',
      successDescription: 'The result of the next pay period report execution',
    })
    .input(z.object({ EmployerKey: z.string(), PayScheduleKey: z.string() }))
    .output(z.file()),
  getReportP11SUMRun: oc
    .route({
      method: 'GET',
      path: '/Report/P11SUM/run',
      tags: ['Reports'],
      summary: 'Runs the P11 summary report',
      description:
        'Returns the result of the executed P11 summary report for the given query parameters',
      successDescription: 'The result of the P11 report execution',
    })
    .input(
      z.object({
        EmployerKey: z.string(),
        PayScheduleKey: z.string(),
        TaxYear: z.string(),
        StartIndex: z.string().exactOptional(),
        MaxIndex: z.string().exactOptional(),
      }),
    )
    .output(z.file()),
  getReportP32Run: oc
    .route({
      method: 'GET',
      path: '/Report/P32/run',
      tags: ['Reports'],
      summary: 'Runs the P32 report',
      description: 'Returns the result of the executed P32 report for the given query parameters',
      successDescription: 'The result of the P32 report execution',
    })
    .input(z.object({ EmployerKey: z.string(), TaxYear: z.string() }))
    .output(z.file()),
  getReportP32SUMRun: oc
    .route({
      method: 'GET',
      path: '/Report/P32SUM/run',
      tags: ['Reports'],
      summary: 'Runs the P32 summary report',
      description:
        'Returns the result of the executed P32 summary report for the given query parameters',
      successDescription: 'The result of the P32 summary report execution',
    })
    .input(z.object({ EmployerKey: z.string(), TaxYear: z.string() }))
    .output(z.file()),
  getReportP45Run: oc
    .route({
      method: 'GET',
      path: '/Report/P45/run',
      tags: ['Reports'],
      summary: 'Runs the P45 report',
      description: 'Returns the result of the executed P45 report for the given query parameters',
      successDescription: 'The result of the P45 report execution',
    })
    .input(
      z.object({
        EmployerKey: z.string(),
        EmployeeKey: z.string(),
        TransformDefinitionKey: z.string().exactOptional(),
      }),
    )
    .output(z.file()),
  getReportP60Run: oc
    .route({
      method: 'GET',
      path: '/Report/P60/run',
      tags: ['Reports'],
      summary: 'Runs the P60 report',
      description: 'Returns the result of the executed P60 report for the given query parameters',
      successDescription: 'The result of the P60 report execution',
    })
    .input(
      z.object({
        EmployerKey: z.string(),
        TaxYear: z.string(),
        EmployeeCodes: z.string().exactOptional(),
        TransformDefinitionKey: z.string().exactOptional(),
        StartIndex: z.string().exactOptional(),
        MaxIndex: z.string().exactOptional(),
      }),
    )
    .output(z.file()),
  getReportPAPDISRun: oc
    .route({
      method: 'GET',
      path: '/Report/PAPDIS/run',
      tags: ['Reports'],
      summary: 'Runs the PAPDIS report',
      description:
        'Returns the result of the executed PAPDIS report. PAPDIS is a free and open data interface standard designed to allow payroll and middleware software developers to create a file that can be used by pension providers to exchange data. http://www.papdis.org/',
      successDescription: 'The result of the PAPDIS report execution',
    })
    .input(
      z.object({
        EmployerKey: z.string(),
        PayScheduleKey: z.string(),
        TaxYear: z.string(),
        PaymentDate: z.iso.date().exactOptional(),
        PensionKey: z.string(),
        MessageFunctionCode: z.string(),
        TransformDefinitionKey: z.string().exactOptional(),
      }),
    )
    .output(z.file()),
  getReportPASSRun: oc
    .route({
      method: 'GET',
      path: '/Report/PASS/run',
      tags: ['Reports'],
      summary: 'Runs the PASS report',
      description:
        'Returns the result of the executed PASS report. PASS stands for Payroll and Systemsync. PASS 1.1 is an extension of the PAPDIS V1.1 schema. https://pensionsynckb.systemsyncsolutions.com/display/PKB/PASS+1.1',
      successDescription: 'The result of the PASS report execution',
    })
    .input(
      z.object({
        EmployerKey: z.string(),
        PayScheduleKey: z.string(),
        TaxYear: z.string(),
        PaymentDate: z.iso.date().exactOptional(),
        PensionKey: z.string(),
        MessageFunctionCode: z.string(),
        IntermediaryId: z.string(),
        DocumentId: z.string(),
      }),
    )
    .output(z.file()),
  getReportPAYDASHBOARDRun: oc
    .route({
      method: 'GET',
      path: '/Report/PAYDASHBOARD/run',
      tags: ['Reports'],
      summary: 'Runs the Pay Dashboard payslips report',
      description:
        'Returns the result of the executed Pay Dashboard payslip report for the given query parameters. See https://api.paydashboard.com for details. For compatability should be returned as JSON with TransformDefinitionKey=Json-Clean.',
      successDescription: 'The result of the Pay Dashboard payslip report execution',
    })
    .input(
      z.object({
        EmployerKey: z.string(),
        PayScheduleKey: z.string(),
        TaxYear: z.string(),
        EmployeeCodes: z.string().exactOptional(),
        TransformDefinitionKey: z.string().exactOptional(),
        StartIndex: z.string().exactOptional(),
        MaxIndex: z.string().exactOptional(),
        PaymentDate: z.iso.date().exactOptional(),
        PublicationDate: z.iso.date(),
      }),
    )
    .output(z.file()),
  getReportPAYSLIP3Run: oc
    .route({
      method: 'GET',
      path: '/Report/PAYSLIP3/run',
      tags: ['Reports'],
      summary: 'Runs the verbose payslip report',
      description:
        'Returns the result of the executed verbose payslip report for the given query parameters',
      successDescription: 'The result of the verbose payslip report execution',
    })
    .input(
      z.object({
        EmployerKey: z.string(),
        PayScheduleKey: z.string(),
        TaxYear: z.string(),
        EmployeeCodes: z.string().exactOptional(),
        TransformDefinitionKey: z.string().exactOptional(),
        StartIndex: z.string().exactOptional(),
        MaxIndex: z.string().exactOptional(),
        PaymentDate: z.iso.date().exactOptional(),
      }),
    )
    .output(z.file()),
  getReportPENLIABILITYRun: oc
    .route({
      method: 'GET',
      path: '/Report/PENLIABILITY/run',
      tags: ['Reports'],
      summary: 'Runs the pension liability report',
      description:
        'Returns the result of the executed pension liability report for the given query parameters',
      successDescription: 'The result of the pension liability report execution',
    })
    .input(z.object({ EmployerKey: z.string(), TaxYear: z.string(), PensionKey: z.string() }))
    .output(z.file()),
  getReportReportDefinitionId: oc
    .route({
      method: 'GET',
      path: '/Report/{ReportDefinitionId}',
      tags: ['Reports'],
      summary: 'Get the report definition',
      description: 'Returns the specified report definition from the authroised application',
      successDescription: 'The report definition object.',
    })
    .input(z.object({ ReportDefinitionId: z.string() }))
    .output(ReportDefinitionSchema),
  putReportReportDefinitionId: oc
    .route({
      method: 'PUT',
      path: '/Report/{ReportDefinitionId}',
      tags: ['Reports'],
      summary: 'Updates a report definition',
      description: 'Updates the existing specified report definition object',
      successDescription: 'The report definition object.',
    })
    .input(
      z.object({
        ReportDefinitionId: z.string(),
        ReportDefinition: z
          .object({
            Active: z
              .boolean()
              .meta({ description: "The report definitions' active" })
              .exactOptional(),
            Readonly: z
              .boolean()
              .meta({ description: "The report definitions' readonly" })
              .exactOptional(),
            ReportQuery: z
              .object({
                Encoding: z.string().meta({ description: "The querys' encoding" }).exactOptional(),
                ExcludeNullOrEmptyElements: z
                  .boolean()
                  .meta({ description: "The querys' exclude null or empty elements" })
                  .exactOptional(),
                Groups: z
                  .object({
                    Group: z
                      .array(
                        z.object({
                          '@GroupName': z
                            .string()
                            .meta({ description: "The entity groups' group name" })
                            .exactOptional(),
                          '@ItemName': z
                            .string()
                            .meta({ description: "The entity groups' item name" })
                            .exactOptional(),
                          '@LoopExpression': z
                            .string()
                            .meta({ description: "The entity groups' loop expression" })
                            .exactOptional(),
                          '@Predicate': z
                            .string()
                            .meta({ description: "The entity groups' predicate" })
                            .exactOptional(),
                          '@Selector': z
                            .string()
                            .meta({ description: "The entity groups' selector" })
                            .exactOptional(),
                          '@UniqueKeyVariable': z
                            .string()
                            .meta({ description: "The entity groups' unique key variable" })
                            .exactOptional(),
                          Condition: z
                            .array(
                              z.object({
                                '@ValueA': z
                                  .string()
                                  .meta({ description: "The compare condition bases' value a" })
                                  .exactOptional(),
                                '@ValueB': z
                                  .string()
                                  .meta({ description: "The compare condition bases' value b" })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: "The entity groups' conditions" })
                            .exactOptional(),
                          Filter: z
                            .array(
                              z.object({
                                '@IsOr': z
                                  .boolean()
                                  .meta({ description: "The filter bases' is or" })
                                  .exactOptional(),
                                '@Property': z
                                  .string()
                                  .meta({ description: "The filter bases' property" })
                                  .exactOptional(),
                                '@Value': z
                                  .string()
                                  .meta({ description: "The filter bases' value" })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: "The entity groups' filters" })
                            .exactOptional(),
                          Order: z
                            .array(
                              z.object({
                                '@Property': z
                                  .string()
                                  .meta({ description: "The order by bases' property" })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: "The entity groups' ordering" })
                            .exactOptional(),
                          Output: z
                            .array(
                              z.object({
                                '@MaxLength': z
                                  .string()
                                  .meta({ description: "The output bases' max length" })
                                  .exactOptional(),
                                '@Output': z
                                  .enum([
                                    'Element',
                                    'Attribute',
                                    'Variable',
                                    'VariableSum',
                                    'VariableAppend',
                                    'VariablePrepend',
                                    'ElementDatePart',
                                    'InnerText',
                                  ])
                                  .meta({ description: "The output bases' output" })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: "The entity groups' outputs" })
                            .exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  })
                  .meta({ description: "The querys' groups" })
                  .exactOptional(),
                RootNodeName: z
                  .string()
                  .meta({ description: "The querys' root node name" })
                  .exactOptional(),
                SuppressMetricAttributes: z
                  .boolean()
                  .meta({ description: "The querys' suppress metric attributes" })
                  .exactOptional(),
                Variables: z
                  .object({
                    Variable: z
                      .array(
                        z.object({
                          '@Name': z
                            .string()
                            .meta({ description: "The name value pairs' name" })
                            .exactOptional(),
                          '@Value': z
                            .string()
                            .meta({ description: "The name value pairs' value" })
                            .exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  })
                  .meta({ description: "The querys' variables" })
                  .exactOptional(),
              })
              .meta({ description: "The report definitions' report query" })
              .exactOptional(),
            SupportedTransforms: z
              .string()
              .meta({ description: "The report definitions' supported transforms" })
              .exactOptional(),
            Title: z
              .string()
              .meta({ description: "The report definitions' title" })
              .exactOptional(),
            Version: z
              .string()
              .meta({ description: "The report definitions' version" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(ReportDefinitionSchema),
  deleteReportReportDefinitionId: oc
    .route({
      method: 'DELETE',
      path: '/Report/{ReportDefinitionId}',
      tags: ['Reports'],
      summary: 'Deletes a report definition',
      description: 'Delete the specified report definition',
      successStatus: 204,
    })
    .input(z.object({ ReportDefinitionId: z.string() })),
  getReportReportDefinitionIdRun: oc
    .route({
      method: 'GET',
      path: '/Report/{ReportDefinitionId}/run',
      tags: ['Reports'],
      summary: 'Runs the specified report definition',
      description: 'Returns the result of the executed report definition',
      successDescription: 'The result of the report execution',
    })
    .input(z.object({ ReportDefinitionId: z.string() }))
    .output(z.file()),
  getReports: oc
    .route({
      method: 'GET',
      path: '/Reports',
      tags: ['Reports'],
      summary: 'Gets all reports',
      description: 'Get links to all saved report definitions under authorised application',
      successDescription: 'The link collection object.',
    })
    .output(LinkCollectionSchema),
  postReports: oc
    .route({
      method: 'POST',
      path: '/Reports',
      tags: ['Reports'],
      summary: 'Create a new report definition',
      description: 'Creates a new report defintion object',
      successStatus: 201,
      successDescription: 'The link object.',
    })
    .input(ReportDefinitionSchema)
    .output(LinkSchema),
  getSchemas: oc
    .route({
      method: 'GET',
      path: '/Schemas',
      tags: ['Schemas'],
      summary: 'Get a list of all available schemas',
      description: 'Returns a collection of links to all the available data object schemas',
      successDescription: 'The link collection object.',
    })
    .output(LinkCollectionSchema),
  getSchemasDtoDataType: oc
    .route({
      method: 'GET',
      path: '/Schemas/{DtoDataType}',
      tags: ['Schemas'],
      summary: 'Get XSD schema',
      description: 'Returns the XSD schema for the specified data type',
      successDescription: 'The data type XSD schema',
    })
    .input(z.object({ DtoDataType: z.string() }))
    .output(z.file()),
  getSecretSecretId: oc
    .route({
      method: 'GET',
      path: '/Secret/{SecretId}',
      tags: ['Application'],
      summary: 'Get Application secret',
      description: 'Get the public visible Application secret object',
      successDescription: 'The application secret object.',
    })
    .input(z.object({ SecretId: z.string() }))
    .output(ApplicationSecretSchema),
  putSecretSecretId: oc
    .route({
      method: 'PUT',
      path: '/Secret/{SecretId}',
      tags: ['Application'],
      summary: 'Create a new Application secret',
      description: 'Create / update an Application secret at the given resource location',
      successStatus: 201,
      successDescription: 'The application secret object.',
    })
    .input(z.object({ SecretId: z.string() }))
    .output(ApplicationSecretSchema),
  deleteSecretSecretId: oc
    .route({
      method: 'DELETE',
      path: '/Secret/{SecretId}',
      tags: ['Application'],
      summary: 'Deletes Application secret',
      description: 'Deletes an Application secret from the given resource location',
      successStatus: 204,
    })
    .input(z.object({ SecretId: z.string() })),
  getSecrets: oc
    .route({
      method: 'GET',
      path: '/Secrets',
      tags: ['Application'],
      summary: 'Get all Application secret links',
      description: 'Get all the Application secret links',
      successDescription: 'The link collection object.',
    })
    .output(LinkCollectionSchema),
  postSecrets: oc
    .route({
      method: 'POST',
      path: '/Secrets',
      tags: ['Application'],
      summary: 'Create a new Application secret',
      description: 'Create new Application secret using auto generated resource location key',
      successStatus: 201,
      successDescription: 'The link object.',
    })
    .output(LinkSchema),
  getTemplateDtoDataType: oc
    .route({
      method: 'GET',
      path: '/Template/{DtoDataType}',
      tags: ['Templates'],
      summary: 'Get the object template',
      description: 'Returns a template instance of the specified data type',
      successDescription: 'The data type template',
    })
    .input(z.object({ DtoDataType: z.string() }))
    .output(z.file()),
  getTemplates: oc
    .route({
      method: 'GET',
      path: '/Templates',
      tags: ['Templates'],
      summary: 'Get a list of all available data object tempaltes',
      description: 'Returns a collection of links to all the available data object templates',
      successDescription: 'The link collection object.',
    })
    .output(LinkCollectionSchema),
  getTransformTransformDefinitionId: oc
    .route({
      method: 'GET',
      path: '/Transform/{TransformDefinitionId}',
      tags: ['Reports'],
      summary: 'Get the transform definition',
      description: 'Returns the specified transform definition from the authroised application',
      successDescription: 'The transform definition object.',
    })
    .input(z.object({ TransformDefinitionId: z.string() }))
    .output(TransformDefinitionSchema),
  putTransformTransformDefinitionId: oc
    .route({
      method: 'PUT',
      path: '/Transform/{TransformDefinitionId}',
      tags: ['Reports'],
      summary: 'Updates a transform definition',
      description: 'Updates the existing specified transform definition object',
      successDescription: 'The transform definition object.',
    })
    .input(
      z.object({
        TransformDefinitionId: z.string(),
        TransformDefinition: z
          .object({
            Active: z
              .boolean()
              .meta({ description: "The transform definitions' active" })
              .exactOptional(),
            ContentType: z
              .string()
              .meta({ description: "The transform definitions' content type" })
              .exactOptional(),
            Definition: z
              .string()
              .meta({ description: "The transform definitions' definition" })
              .exactOptional(),
            DefinitionType: z
              .string()
              .meta({ description: "The transform definitions' definition type" })
              .exactOptional(),
            Readonly: z
              .boolean()
              .meta({ description: "The transform definitions' readonly" })
              .exactOptional(),
            SupportedReports: z
              .string()
              .meta({ description: "The transform definitions' supported reports" })
              .exactOptional(),
            TaxYear: z
              .int32()
              .meta({ description: "The transform definitions' tax year" })
              .exactOptional(),
            Title: z
              .string()
              .meta({ description: "The transform definitions' title" })
              .exactOptional(),
            Version: z
              .string()
              .meta({ description: "The transform definitions' version" })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(TransformDefinitionSchema),
  deleteTransformTransformDefinitionId: oc
    .route({
      method: 'DELETE',
      path: '/Transform/{TransformDefinitionId}',
      tags: ['Reports'],
      summary: 'Deletes a transform definition',
      description: 'Delete the specified transform definition',
      successStatus: 204,
    })
    .input(z.object({ TransformDefinitionId: z.string() })),
  getTransforms: oc
    .route({
      method: 'GET',
      path: '/Transforms',
      tags: ['Reports'],
      summary: 'Gets all transform definitions',
      description: 'Get links to all saved transform definitions under authorised application',
      successDescription: 'The link collection object.',
    })
    .output(LinkCollectionSchema),
  postTransforms: oc
    .route({
      method: 'POST',
      path: '/Transforms',
      tags: ['Reports'],
      summary: 'Create a new transform definition',
      description: 'Creates a new transform defintion object',
      successStatus: 201,
      successDescription: 'The link object.',
    })
    .input(TransformDefinitionSchema)
    .output(LinkSchema),
  getUserUserId: oc
    .route({
      method: 'GET',
      path: '/User/{UserId}',
      tags: ['User'],
      summary: 'Gets the user object',
      description: 'Gets the user object for application',
      successDescription: 'The user object.',
    })
    .input(z.object({ UserId: z.string() }))
    .output(UserSchema),
  putUserUserId: oc
    .route({
      method: 'PUT',
      path: '/User/{UserId}',
      tags: ['User'],
      summary: 'Puts user object',
      description: 'Puts the user object into the specified resource location',
      successDescription: 'The user object.',
    })
    .input(z.object({ UserId: z.string() }))
    .output(UserSchema),
  deleteUserUserId: oc
    .route({
      method: 'DELETE',
      path: '/User/{UserId}',
      tags: ['User'],
      summary: 'Deletes the user object',
      description: 'Deletes the user object from the application',
    })
    .input(z.object({ UserId: z.string() })),
  patchUserUserId: oc
    .route({
      method: 'PATCH',
      path: '/User/{UserId}',
      tags: ['User'],
      summary: 'Patch user object',
      description: 'Patch the user object at the specified resource location',
      successDescription: 'The user object.',
    })
    .input(z.object({ UserId: z.string() }))
    .output(UserSchema),
  getUserUserIdPermissions: oc
    .route({
      method: 'GET',
      path: '/User/{UserId}/Permissions',
      tags: ['Permission', 'User'],
      summary: 'Gets the user permissions',
      description: 'Gets the user permission instances',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ UserId: z.string() }))
    .output(LinkCollectionSchema),
  getUserUserIdTagTagId: oc
    .route({
      method: 'GET',
      path: '/User/{UserId}/Tag/{TagId}',
      tags: ['Tagging', 'User'],
      summary: 'Get user tag',
      description: 'Gets a tag from the user',
      successDescription: 'The tag object.',
    })
    .input(z.object({ UserId: z.string(), TagId: z.string() }))
    .output(TagSchema),
  putUserUserIdTagTagId: oc
    .route({
      method: 'PUT',
      path: '/User/{UserId}/Tag/{TagId}',
      tags: ['Tagging', 'User'],
      summary: 'Insert user tag',
      description: 'Inserts a tag on the user',
      successDescription: 'The tag object.',
    })
    .input(z.object({ UserId: z.string(), TagId: z.string() }))
    .output(TagSchema),
  deleteUserUserIdTagTagId: oc
    .route({
      method: 'DELETE',
      path: '/User/{UserId}/Tag/{TagId}',
      tags: ['Tagging', 'User'],
      summary: 'Delete user tag',
      description: 'Deletes a tag from the user',
    })
    .input(z.object({ UserId: z.string(), TagId: z.string() })),
  getUserUserIdTags: oc
    .route({
      method: 'GET',
      path: '/User/{UserId}/Tags',
      tags: ['Tagging', 'User'],
      summary: 'Get tags from user',
      description: 'Gets all tags from the user',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ UserId: z.string() }))
    .output(LinkCollectionSchema),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/Users',
      tags: ['User'],
      summary: 'Gets all user objects',
      description: 'Gets all user objects for application',
      successDescription: 'The link collection object.',
    })
    .output(LinkCollectionSchema),
  postUsers: oc
    .route({
      method: 'POST',
      path: '/Users',
      tags: ['User'],
      summary: 'Post user object',
      description: 'Post the new user object into the application',
      successDescription: 'The link object.',
    })
    .output(LinkSchema),
  getUsersTagTagId: oc
    .route({
      method: 'GET',
      path: '/Users/Tag/{TagId}',
      tags: ['Tagging', 'User'],
      summary: 'Get links to tagged users',
      description: 'Gets the users with the specified tag',
      successDescription: 'The link collection object.',
    })
    .input(z.object({ TagId: z.string() }))
    .output(LinkCollectionSchema),
  getUsersTags: oc
    .route({
      method: 'GET',
      path: '/Users/Tags',
      tags: ['Tagging', 'User'],
      summary: 'Get all user tags',
      description: 'Get all tags from all users',
      successDescription: 'The link collection object.',
    })
    .output(LinkCollectionSchema),
}
