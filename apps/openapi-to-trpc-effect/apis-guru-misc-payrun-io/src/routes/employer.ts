import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(EmployerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          Employer: Schema.optionalKey(
            Schema.Struct({
              Address: Schema.optionalKey(
                Schema.Struct({
                  Address1: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 1" }),
                  ),
                  Address2: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 2" }),
                  ),
                  Address3: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 3" }),
                  ),
                  Address4: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 4" }),
                  ),
                  Country: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' country" }),
                  ),
                  Postcode: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' postcode" }),
                  ),
                }).annotate({ description: "The employers' address" }),
              ),
              ApprenticeshipLevyAllowance: Schema.optionalKey(
                Schema.Number.annotate({
                  description: "The employers' apprenticeship levy allowance",
                }),
              ),
              AutoEnrolment: Schema.optionalKey(
                Schema.Struct({
                  Pension: Schema.optionalKey(
                    Schema.Struct({
                      '@href': Schema.optionalKey(
                        Schema.String.annotate({ description: "The links' href" }),
                      ),
                      '@rel': Schema.optionalKey(
                        Schema.String.annotate({ description: "The links' target type" }),
                      ),
                      '@title': Schema.optionalKey(
                        Schema.String.annotate({ description: "The links' title" }),
                      ),
                    }).annotate({ description: "The employer auto enrolments' pension" }),
                  ),
                  PostponementDate: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ).annotate({ description: "The employer auto enrolments' postponement date" }),
                  ),
                  PrimaryAddress: Schema.optionalKey(
                    Schema.Struct({
                      Address1: Schema.optionalKey(
                        Schema.String.annotate({ description: "The addresss' line 1" }),
                      ),
                      Address2: Schema.optionalKey(
                        Schema.String.annotate({ description: "The addresss' line 2" }),
                      ),
                      Address3: Schema.optionalKey(
                        Schema.String.annotate({ description: "The addresss' line 3" }),
                      ),
                      Address4: Schema.optionalKey(
                        Schema.String.annotate({ description: "The addresss' line 4" }),
                      ),
                      Country: Schema.optionalKey(
                        Schema.String.annotate({ description: "The addresss' country" }),
                      ),
                      Postcode: Schema.optionalKey(
                        Schema.String.annotate({ description: "The addresss' postcode" }),
                      ),
                    }).annotate({ description: "The employer auto enrolments' primary address" }),
                  ),
                  PrimaryEmail: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The employer auto enrolments' primary email",
                    }),
                  ),
                  PrimaryFirstName: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The employer auto enrolments' primary first name",
                    }),
                  ),
                  PrimaryJobTitle: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The employer auto enrolments' primary job title",
                    }),
                  ),
                  PrimaryLastName: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The employer auto enrolments' primary last name",
                    }),
                  ),
                  PrimaryTelephone: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The employer auto enrolments' primary telephone",
                    }),
                  ),
                  ReEnrolmentDayOffset: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description: "The employer auto enrolments' re enrolment day offset",
                    }),
                  ),
                  ReEnrolmentMonthOffset: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description: "The employer auto enrolments' re enrolment month offset",
                    }),
                  ),
                  RecentOptOutReEnrolmentExcluded: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        "The employer auto enrolments' recent opt out re enrolment excluded",
                    }),
                  ),
                  SecondaryAddress: Schema.optionalKey(
                    Schema.Struct({
                      Address1: Schema.optionalKey(
                        Schema.String.annotate({ description: "The addresss' line 1" }),
                      ),
                      Address2: Schema.optionalKey(
                        Schema.String.annotate({ description: "The addresss' line 2" }),
                      ),
                      Address3: Schema.optionalKey(
                        Schema.String.annotate({ description: "The addresss' line 3" }),
                      ),
                      Address4: Schema.optionalKey(
                        Schema.String.annotate({ description: "The addresss' line 4" }),
                      ),
                      Country: Schema.optionalKey(
                        Schema.String.annotate({ description: "The addresss' country" }),
                      ),
                      Postcode: Schema.optionalKey(
                        Schema.String.annotate({ description: "The addresss' postcode" }),
                      ),
                    }).annotate({ description: "The employer auto enrolments' secondary address" }),
                  ),
                  SecondaryEmail: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The employer auto enrolments' secondary email",
                    }),
                  ),
                  SecondaryFirstName: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The employer auto enrolments' secondary first name",
                    }),
                  ),
                  SecondaryJobTitle: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The employer auto enrolments' secondary job title",
                    }),
                  ),
                  SecondaryLastName: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The employer auto enrolments' secondary last name",
                    }),
                  ),
                  SecondaryTelephone: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The employer auto enrolments' secondary telephone",
                    }),
                  ),
                  StagingDate: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ).annotate({ description: "The employer auto enrolments' staging date" }),
                  ),
                }).annotate({ description: "The employers' auto enrolment" }),
              ),
              BacsServiceUserNumber: Schema.optionalKey(
                Schema.String.annotate({ description: "The employers' bacs service user number" }),
              ),
              BankAccount: Schema.optionalKey(
                Schema.Struct({
                  AccountName: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' account name" }),
                  ),
                  AccountNumber: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' account number" }),
                  ),
                  BranchName: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' branch name" }),
                  ),
                  Reference: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' reference" }),
                  ),
                  SortCode: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' sort code" }),
                  ),
                }).annotate({ description: "The employers' bank account" }),
              ),
              CalculateApprenticeshipLevy: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "The employers' calculate apprenticeship levy",
                }),
              ),
              ClaimEmploymentAllowance: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "The employers' claim employment allowance",
                }),
              ),
              ClaimSmallEmployerRelief: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "The employers' claim small employer relief",
                }),
              ),
              EffectiveDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employers' effective date" }),
              ),
              HmrcSettings: Schema.optionalKey(
                Schema.Struct({
                  AccountingOfficeRef: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The hmrc settingss' accounting office ref",
                    }),
                  ),
                  COTAXRef: Schema.optionalKey(
                    Schema.String.annotate({ description: "The hmrc settingss' c o t a x ref" }),
                  ),
                  ContactEmail: Schema.optionalKey(
                    Schema.String.annotate({ description: "The hmrc settingss' contact email" }),
                  ),
                  ContactFax: Schema.optionalKey(
                    Schema.String.annotate({ description: "The hmrc settingss' contact fax" }),
                  ),
                  ContactFirstName: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The hmrc settingss' contact first name",
                    }),
                  ),
                  ContactLastName: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The hmrc settingss' contact last name",
                    }),
                  ),
                  ContactTelephone: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The hmrc settingss' contact telephone",
                    }),
                  ),
                  EmploymentAllowanceOverride: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: "The hmrc settingss' employment allowance override",
                    }),
                  ),
                  Password: Schema.optionalKey(
                    Schema.String.annotate({ description: "The hmrc settingss' password" }),
                  ),
                  SAUTR: Schema.optionalKey(
                    Schema.String.annotate({ description: "The hmrc settingss' s a u t r" }),
                  ),
                  Sender: Schema.optionalKey(
                    Schema.Literals([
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
                    ]).annotate({ description: "The hmrc settingss' sender" }),
                  ),
                  SenderId: Schema.optionalKey(
                    Schema.String.annotate({ description: "The hmrc settingss' sender id" }),
                  ),
                  StateAidSector: Schema.optionalKey(
                    Schema.Literals([
                      'Agriculture',
                      'FisheriesAquaculture',
                      'RoadTransport',
                      'Industrial',
                      'NotApplicable',
                    ]).annotate({ description: "The hmrc settingss' state aid sector" }),
                  ),
                  TaxOfficeNumber: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The hmrc settingss' tax office number",
                    }),
                  ),
                  TaxOfficeReference: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The hmrc settingss' tax office reference",
                    }),
                  ),
                }).annotate({ description: "The employers' hmrc settings" }),
              ),
              MetaData: Schema.optionalKey(
                Schema.Struct({}).annotate({ description: "The employers' meta data" }),
              ),
              Name: Schema.optionalKey(
                Schema.String.annotate({ description: "The employers' name" }),
              ),
              NextRevisionDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employers' next revision date" }),
              ),
              Region: Schema.optionalKey(
                Schema.Literals(['NotSet', 'England', 'Scotland', 'Wales']).annotate({
                  description: "The employers' region",
                }),
              ),
              Revision: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The employers' revision",
                }),
              ),
              RuleExclusions: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({ description: "The employers' rule exclusions" }),
              ),
              Territory: Schema.optionalKey(
                Schema.Literal('UnitedKingdom').annotate({
                  description: "The employers' territory",
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          Employer: Schema.optionalKey(
            Schema.Struct({
              Address: Schema.optionalKey(
                Schema.Struct({
                  Address1: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 1" }),
                  ),
                  Address2: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 2" }),
                  ),
                  Address3: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 3" }),
                  ),
                  Address4: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 4" }),
                  ),
                  Country: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' country" }),
                  ),
                  Postcode: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' postcode" }),
                  ),
                }).annotate({ description: "The employers' address" }),
              ),
              ApprenticeshipLevyAllowance: Schema.optionalKey(
                Schema.Number.annotate({
                  description: "The employers' apprenticeship levy allowance",
                }),
              ),
              AutoEnrolment: Schema.optionalKey(
                Schema.Struct({
                  Pension: Schema.optionalKey(
                    Schema.Struct({
                      '@href': Schema.optionalKey(
                        Schema.String.annotate({ description: "The links' href" }),
                      ),
                      '@rel': Schema.optionalKey(
                        Schema.String.annotate({ description: "The links' target type" }),
                      ),
                      '@title': Schema.optionalKey(
                        Schema.String.annotate({ description: "The links' title" }),
                      ),
                    }).annotate({ description: "The employer auto enrolments' pension" }),
                  ),
                  PostponementDate: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ).annotate({ description: "The employer auto enrolments' postponement date" }),
                  ),
                  PrimaryAddress: Schema.optionalKey(
                    Schema.Struct({
                      Address1: Schema.optionalKey(
                        Schema.String.annotate({ description: "The addresss' line 1" }),
                      ),
                      Address2: Schema.optionalKey(
                        Schema.String.annotate({ description: "The addresss' line 2" }),
                      ),
                      Address3: Schema.optionalKey(
                        Schema.String.annotate({ description: "The addresss' line 3" }),
                      ),
                      Address4: Schema.optionalKey(
                        Schema.String.annotate({ description: "The addresss' line 4" }),
                      ),
                      Country: Schema.optionalKey(
                        Schema.String.annotate({ description: "The addresss' country" }),
                      ),
                      Postcode: Schema.optionalKey(
                        Schema.String.annotate({ description: "The addresss' postcode" }),
                      ),
                    }).annotate({ description: "The employer auto enrolments' primary address" }),
                  ),
                  PrimaryEmail: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The employer auto enrolments' primary email",
                    }),
                  ),
                  PrimaryFirstName: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The employer auto enrolments' primary first name",
                    }),
                  ),
                  PrimaryJobTitle: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The employer auto enrolments' primary job title",
                    }),
                  ),
                  PrimaryLastName: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The employer auto enrolments' primary last name",
                    }),
                  ),
                  PrimaryTelephone: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The employer auto enrolments' primary telephone",
                    }),
                  ),
                  ReEnrolmentDayOffset: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description: "The employer auto enrolments' re enrolment day offset",
                    }),
                  ),
                  ReEnrolmentMonthOffset: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description: "The employer auto enrolments' re enrolment month offset",
                    }),
                  ),
                  RecentOptOutReEnrolmentExcluded: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        "The employer auto enrolments' recent opt out re enrolment excluded",
                    }),
                  ),
                  SecondaryAddress: Schema.optionalKey(
                    Schema.Struct({
                      Address1: Schema.optionalKey(
                        Schema.String.annotate({ description: "The addresss' line 1" }),
                      ),
                      Address2: Schema.optionalKey(
                        Schema.String.annotate({ description: "The addresss' line 2" }),
                      ),
                      Address3: Schema.optionalKey(
                        Schema.String.annotate({ description: "The addresss' line 3" }),
                      ),
                      Address4: Schema.optionalKey(
                        Schema.String.annotate({ description: "The addresss' line 4" }),
                      ),
                      Country: Schema.optionalKey(
                        Schema.String.annotate({ description: "The addresss' country" }),
                      ),
                      Postcode: Schema.optionalKey(
                        Schema.String.annotate({ description: "The addresss' postcode" }),
                      ),
                    }).annotate({ description: "The employer auto enrolments' secondary address" }),
                  ),
                  SecondaryEmail: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The employer auto enrolments' secondary email",
                    }),
                  ),
                  SecondaryFirstName: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The employer auto enrolments' secondary first name",
                    }),
                  ),
                  SecondaryJobTitle: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The employer auto enrolments' secondary job title",
                    }),
                  ),
                  SecondaryLastName: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The employer auto enrolments' secondary last name",
                    }),
                  ),
                  SecondaryTelephone: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The employer auto enrolments' secondary telephone",
                    }),
                  ),
                  StagingDate: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ).annotate({ description: "The employer auto enrolments' staging date" }),
                  ),
                }).annotate({ description: "The employers' auto enrolment" }),
              ),
              BacsServiceUserNumber: Schema.optionalKey(
                Schema.String.annotate({ description: "The employers' bacs service user number" }),
              ),
              BankAccount: Schema.optionalKey(
                Schema.Struct({
                  AccountName: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' account name" }),
                  ),
                  AccountNumber: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' account number" }),
                  ),
                  BranchName: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' branch name" }),
                  ),
                  Reference: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' reference" }),
                  ),
                  SortCode: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' sort code" }),
                  ),
                }).annotate({ description: "The employers' bank account" }),
              ),
              CalculateApprenticeshipLevy: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "The employers' calculate apprenticeship levy",
                }),
              ),
              ClaimEmploymentAllowance: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "The employers' claim employment allowance",
                }),
              ),
              ClaimSmallEmployerRelief: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "The employers' claim small employer relief",
                }),
              ),
              EffectiveDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employers' effective date" }),
              ),
              HmrcSettings: Schema.optionalKey(
                Schema.Struct({
                  AccountingOfficeRef: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The hmrc settingss' accounting office ref",
                    }),
                  ),
                  COTAXRef: Schema.optionalKey(
                    Schema.String.annotate({ description: "The hmrc settingss' c o t a x ref" }),
                  ),
                  ContactEmail: Schema.optionalKey(
                    Schema.String.annotate({ description: "The hmrc settingss' contact email" }),
                  ),
                  ContactFax: Schema.optionalKey(
                    Schema.String.annotate({ description: "The hmrc settingss' contact fax" }),
                  ),
                  ContactFirstName: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The hmrc settingss' contact first name",
                    }),
                  ),
                  ContactLastName: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The hmrc settingss' contact last name",
                    }),
                  ),
                  ContactTelephone: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The hmrc settingss' contact telephone",
                    }),
                  ),
                  EmploymentAllowanceOverride: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: "The hmrc settingss' employment allowance override",
                    }),
                  ),
                  Password: Schema.optionalKey(
                    Schema.String.annotate({ description: "The hmrc settingss' password" }),
                  ),
                  SAUTR: Schema.optionalKey(
                    Schema.String.annotate({ description: "The hmrc settingss' s a u t r" }),
                  ),
                  Sender: Schema.optionalKey(
                    Schema.Literals([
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
                    ]).annotate({ description: "The hmrc settingss' sender" }),
                  ),
                  SenderId: Schema.optionalKey(
                    Schema.String.annotate({ description: "The hmrc settingss' sender id" }),
                  ),
                  StateAidSector: Schema.optionalKey(
                    Schema.Literals([
                      'Agriculture',
                      'FisheriesAquaculture',
                      'RoadTransport',
                      'Industrial',
                      'NotApplicable',
                    ]).annotate({ description: "The hmrc settingss' state aid sector" }),
                  ),
                  TaxOfficeNumber: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The hmrc settingss' tax office number",
                    }),
                  ),
                  TaxOfficeReference: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "The hmrc settingss' tax office reference",
                    }),
                  ),
                }).annotate({ description: "The employers' hmrc settings" }),
              ),
              MetaData: Schema.optionalKey(
                Schema.Struct({}).annotate({ description: "The employers' meta data" }),
              ),
              Name: Schema.optionalKey(
                Schema.String.annotate({ description: "The employers' name" }),
              ),
              NextRevisionDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employers' next revision date" }),
              ),
              Region: Schema.optionalKey(
                Schema.Literals(['NotSet', 'England', 'Scotland', 'Wales']).annotate({
                  description: "The employers' region",
                }),
              ),
              Revision: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The employers' revision",
                }),
              ),
              RuleExclusions: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({ description: "The employers' rule exclusions" }),
              ),
              Territory: Schema.optionalKey(
                Schema.Literal('UnitedKingdom').annotate({
                  description: "The employers' territory",
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisLineTypeCisLineTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, CisLineTypeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CisLineTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdCisLineTypeCisLineTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          CisLineTypeId: Schema.String,
          CisLineType: Schema.optionalKey(
            Schema.Struct({
              Description: Schema.optionalKey(
                Schema.String.annotate({ description: "The cis line types' description" }),
              ),
              LineType: Schema.optionalKey(
                Schema.String.annotate({ description: "The cis line types' line type" }),
              ),
              NominalCode: Schema.optionalKey(
                Schema.Struct({
                  '@href': Schema.optionalKey(
                    Schema.String.annotate({ description: "The links' href" }),
                  ),
                  '@rel': Schema.optionalKey(
                    Schema.String.annotate({ description: "The links' target type" }),
                  ),
                  '@title': Schema.optionalKey(
                    Schema.String.annotate({ description: "The links' title" }),
                  ),
                }).annotate({ description: "The cis line types' nominal code" }),
              ),
              TaxTreatment: Schema.optionalKey(
                Schema.Literals(['Taxable', 'NonTaxable', 'Notional', 'Materials']).annotate({
                  description: "The cis line types' tax treatment",
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CisLineTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdCisLineTypeCisLineTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, CisLineTypeId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          CisLineTypeId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          CisLineTypeId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          CisLineTypeId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisLineTypeCisLineTypeIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, CisLineTypeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisLineTypes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdCisLineTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          CisLineType: Schema.optionalKey(
            Schema.Struct({
              Description: Schema.optionalKey(
                Schema.String.annotate({ description: "The cis line types' description" }),
              ),
              LineType: Schema.optionalKey(
                Schema.String.annotate({ description: "The cis line types' line type" }),
              ),
              NominalCode: Schema.optionalKey(
                Schema.Struct({
                  '@href': Schema.optionalKey(
                    Schema.String.annotate({ description: "The links' href" }),
                  ),
                  '@rel': Schema.optionalKey(
                    Schema.String.annotate({ description: "The links' target type" }),
                  ),
                  '@title': Schema.optionalKey(
                    Schema.String.annotate({ description: "The links' title" }),
                  ),
                }).annotate({ description: "The cis line types' nominal code" }),
              ),
              TaxTreatment: Schema.optionalKey(
                Schema.Literals(['Taxable', 'NonTaxable', 'Notional', 'Materials']).annotate({
                  description: "The cis line types' tax treatment",
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisLineTypesTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String, TagId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisLineTypesTags: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisTransactionCisTransactionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, CisTransactionId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CisTransactionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdCisTransactionCisTransactionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, CisTransactionId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisTransactions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdDpsMessageDpsMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, DpsMessageId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DpsMessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdDpsMessageDpsMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, DpsMessageId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DpsMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdDpsMessageDpsMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, DpsMessageId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdDpsMessageDpsMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, DpsMessageId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DpsMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdDpsMessages: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdDpsMessages: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdEmployeeEmployeeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          Employee: Schema.optionalKey(
            Schema.Struct({
              AEAssessmentOverride: Schema.optionalKey(
                Schema.Literals([
                  'None',
                  'OptOut',
                  'OptIn',
                  'VoluntaryJoiner',
                  'ContractualPension',
                  'CeasedMembership',
                  'Leaver',
                  'Excluded',
                ]).annotate({ description: "The employees' a e assessment override" }),
              ),
              AEAssessmentOverrideDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employees' a e assessment override date" }),
              ),
              AEExclusionReasonCode: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({ description: "The employees' a e exclusion reason code" }),
              ),
              AEPostponementDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employees' a e postponement date" }),
              ),
              Address: Schema.optionalKey(
                Schema.Struct({
                  Address1: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 1" }),
                  ),
                  Address2: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 2" }),
                  ),
                  Address3: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 3" }),
                  ),
                  Address4: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 4" }),
                  ),
                  Country: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' country" }),
                  ),
                  Postcode: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' postcode" }),
                  ),
                }).annotate({ description: "The employees' address" }),
              ),
              BankAccount: Schema.optionalKey(
                Schema.Struct({
                  AccountName: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' account name" }),
                  ),
                  AccountNumber: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' account number" }),
                  ),
                  BranchName: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' branch name" }),
                  ),
                  Reference: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' reference" }),
                  ),
                  SortCode: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' sort code" }),
                  ),
                }).annotate({ description: "The employees' bank account" }),
              ),
              Code: Schema.optionalKey(
                Schema.String.annotate({ description: "The employees' code" }),
              ),
              DateOfBirth: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employees' date of birth" }),
              ),
              Deactivated: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The employees' deactivated" }),
              ),
              DirectorshipAppointmentDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employees' directorship appointment date" }),
              ),
              EEACitizen: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The employees' e e a citizen" }),
              ),
              EPM6: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The employees' e p m6" }),
              ),
              EffectiveDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employees' effective date" }),
              ),
              EmployeePartner: Schema.optionalKey(
                Schema.Struct({
                  FirstName: Schema.optionalKey(
                    Schema.String.annotate({ description: "The employee partners' first name" }),
                  ),
                  Initials: Schema.optionalKey(
                    Schema.String.annotate({ description: "The employee partners' initials" }),
                  ),
                  LastName: Schema.optionalKey(
                    Schema.String.annotate({ description: "The employee partners' last name" }),
                  ),
                  MiddleName: Schema.optionalKey(
                    Schema.String.annotate({ description: "The employee partners' middle name" }),
                  ),
                  NiNumber: Schema.optionalKey(
                    Schema.String.annotate({ description: "The employee partners' ni number" }),
                  ),
                }).annotate({ description: "The employees' employee partner" }),
              ),
              FirstName: Schema.optionalKey(
                Schema.String.annotate({ description: "The employees' the first name" }),
              ),
              Gender: Schema.optionalKey(
                Schema.Literals(['Unknown', 'Male', 'Female']).annotate({
                  description: "The employees' gender",
                }),
              ),
              HoursPerWeek: Schema.optionalKey(
                Schema.Number.annotate({ description: "The employees' hours per week" }),
              ),
              Initials: Schema.optionalKey(
                Schema.String.annotate({ description: "The employees' initials" }),
              ),
              IrregularEmployment: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The employees' irregular employment" }),
              ),
              IsAgencyWorker: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The employees' is agency worker" }),
              ),
              LastName: Schema.optionalKey(
                Schema.String.annotate({ description: "The employees' last name" }),
              ),
              LeaverReason: Schema.optionalKey(
                Schema.Literals([
                  'Resigned',
                  'Dismissed',
                  'Redundant',
                  'Retired',
                  'Deceased',
                  'LegalCustody',
                  'Other',
                ]).annotate({ description: "The employees' leaver reason" }),
              ),
              LeavingDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employees' leaving date" }),
              ),
              MaritalStatus: Schema.optionalKey(
                Schema.Literals(['NotSet', 'Single', 'Married', 'Divorced', 'Widowed']).annotate({
                  description: "The employees' marital status",
                }),
              ),
              MetaData: Schema.optionalKey(
                Schema.Struct({}).annotate({ description: "The employees' meta data" }),
              ),
              MiddleName: Schema.optionalKey(
                Schema.String.annotate({ description: "The employees' middle name" }),
              ),
              NextRevisionDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employees' next revision date" }),
              ),
              NiNumber: Schema.optionalKey(
                Schema.String.annotate({ description: "The employees' ni number" }),
              ),
              NicLiability: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({ description: "The employees' nic liability" }),
              ),
              OffPayrollWorker: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The employees' off payroll worker" }),
              ),
              OnStrike: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The employees' on strike" }),
              ),
              P45IssuedDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employees' p45 issued date" }),
              ),
              PassportNumber: Schema.optionalKey(
                Schema.String.annotate({ description: "The employees' passport number" }),
              ),
              PaySchedule: Schema.optionalKey(
                Schema.Struct({
                  '@href': Schema.optionalKey(
                    Schema.String.annotate({ description: "The links' href" }),
                  ),
                  '@rel': Schema.optionalKey(
                    Schema.String.annotate({ description: "The links' target type" }),
                  ),
                  '@title': Schema.optionalKey(
                    Schema.String.annotate({ description: "The links' title" }),
                  ),
                }).annotate({ description: "The employees' pay schedule" }),
              ),
              PaymentMethod: Schema.optionalKey(
                Schema.Literals([
                  'NotSet',
                  'Cash',
                  'Cheque',
                  'BACS',
                  'FasterPayments',
                  'Other',
                ]).annotate({ description: "The employees' payment method" }),
              ),
              PaymentToANonIndividual: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "The employees' payment to a non individual",
                }),
              ),
              Region: Schema.optionalKey(
                Schema.Literals(['NotSet', 'England', 'Scotland', 'Wales']).annotate({
                  description: "The employees' region",
                }),
              ),
              Revision: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The employees' revision",
                }),
              ),
              RuleExclusions: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({ description: "The employees' rule exclusions" }),
              ),
              Seconded: Schema.optionalKey(
                Schema.Literals([
                  'NotSet',
                  'Stay183DaysOrMore',
                  'StayLessThan183Days',
                  'InOutUk',
                ]).annotate({ description: "The employees' seconded" }),
              ),
              StartDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employees' start date" }),
              ),
              StarterDeclaration: Schema.optionalKey(
                Schema.Literals(['PreviouslyReported', 'A', 'B', 'C']).annotate({
                  description: "The employees' starter declaration",
                }),
              ),
              Territory: Schema.optionalKey(
                Schema.Literal('UnitedKingdom').annotate({
                  description: "The employees' territory",
                }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ description: "The employees' title" }),
              ),
              VeteranPeriodStartDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employees' veteran period start date" }),
              ),
              WorkingWeek: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({ description: "The employees' working week" }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdEmployeeEmployeeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          Employee: Schema.optionalKey(
            Schema.Struct({
              AEAssessmentOverride: Schema.optionalKey(
                Schema.Literals([
                  'None',
                  'OptOut',
                  'OptIn',
                  'VoluntaryJoiner',
                  'ContractualPension',
                  'CeasedMembership',
                  'Leaver',
                  'Excluded',
                ]).annotate({ description: "The employees' a e assessment override" }),
              ),
              AEAssessmentOverrideDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employees' a e assessment override date" }),
              ),
              AEExclusionReasonCode: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({ description: "The employees' a e exclusion reason code" }),
              ),
              AEPostponementDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employees' a e postponement date" }),
              ),
              Address: Schema.optionalKey(
                Schema.Struct({
                  Address1: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 1" }),
                  ),
                  Address2: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 2" }),
                  ),
                  Address3: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 3" }),
                  ),
                  Address4: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 4" }),
                  ),
                  Country: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' country" }),
                  ),
                  Postcode: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' postcode" }),
                  ),
                }).annotate({ description: "The employees' address" }),
              ),
              BankAccount: Schema.optionalKey(
                Schema.Struct({
                  AccountName: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' account name" }),
                  ),
                  AccountNumber: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' account number" }),
                  ),
                  BranchName: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' branch name" }),
                  ),
                  Reference: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' reference" }),
                  ),
                  SortCode: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' sort code" }),
                  ),
                }).annotate({ description: "The employees' bank account" }),
              ),
              Code: Schema.optionalKey(
                Schema.String.annotate({ description: "The employees' code" }),
              ),
              DateOfBirth: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employees' date of birth" }),
              ),
              Deactivated: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The employees' deactivated" }),
              ),
              DirectorshipAppointmentDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employees' directorship appointment date" }),
              ),
              EEACitizen: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The employees' e e a citizen" }),
              ),
              EPM6: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The employees' e p m6" }),
              ),
              EffectiveDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employees' effective date" }),
              ),
              EmployeePartner: Schema.optionalKey(
                Schema.Struct({
                  FirstName: Schema.optionalKey(
                    Schema.String.annotate({ description: "The employee partners' first name" }),
                  ),
                  Initials: Schema.optionalKey(
                    Schema.String.annotate({ description: "The employee partners' initials" }),
                  ),
                  LastName: Schema.optionalKey(
                    Schema.String.annotate({ description: "The employee partners' last name" }),
                  ),
                  MiddleName: Schema.optionalKey(
                    Schema.String.annotate({ description: "The employee partners' middle name" }),
                  ),
                  NiNumber: Schema.optionalKey(
                    Schema.String.annotate({ description: "The employee partners' ni number" }),
                  ),
                }).annotate({ description: "The employees' employee partner" }),
              ),
              FirstName: Schema.optionalKey(
                Schema.String.annotate({ description: "The employees' the first name" }),
              ),
              Gender: Schema.optionalKey(
                Schema.Literals(['Unknown', 'Male', 'Female']).annotate({
                  description: "The employees' gender",
                }),
              ),
              HoursPerWeek: Schema.optionalKey(
                Schema.Number.annotate({ description: "The employees' hours per week" }),
              ),
              Initials: Schema.optionalKey(
                Schema.String.annotate({ description: "The employees' initials" }),
              ),
              IrregularEmployment: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The employees' irregular employment" }),
              ),
              IsAgencyWorker: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The employees' is agency worker" }),
              ),
              LastName: Schema.optionalKey(
                Schema.String.annotate({ description: "The employees' last name" }),
              ),
              LeaverReason: Schema.optionalKey(
                Schema.Literals([
                  'Resigned',
                  'Dismissed',
                  'Redundant',
                  'Retired',
                  'Deceased',
                  'LegalCustody',
                  'Other',
                ]).annotate({ description: "The employees' leaver reason" }),
              ),
              LeavingDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employees' leaving date" }),
              ),
              MaritalStatus: Schema.optionalKey(
                Schema.Literals(['NotSet', 'Single', 'Married', 'Divorced', 'Widowed']).annotate({
                  description: "The employees' marital status",
                }),
              ),
              MetaData: Schema.optionalKey(
                Schema.Struct({}).annotate({ description: "The employees' meta data" }),
              ),
              MiddleName: Schema.optionalKey(
                Schema.String.annotate({ description: "The employees' middle name" }),
              ),
              NextRevisionDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employees' next revision date" }),
              ),
              NiNumber: Schema.optionalKey(
                Schema.String.annotate({ description: "The employees' ni number" }),
              ),
              NicLiability: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({ description: "The employees' nic liability" }),
              ),
              OffPayrollWorker: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The employees' off payroll worker" }),
              ),
              OnStrike: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The employees' on strike" }),
              ),
              P45IssuedDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employees' p45 issued date" }),
              ),
              PassportNumber: Schema.optionalKey(
                Schema.String.annotate({ description: "The employees' passport number" }),
              ),
              PaySchedule: Schema.optionalKey(
                Schema.Struct({
                  '@href': Schema.optionalKey(
                    Schema.String.annotate({ description: "The links' href" }),
                  ),
                  '@rel': Schema.optionalKey(
                    Schema.String.annotate({ description: "The links' target type" }),
                  ),
                  '@title': Schema.optionalKey(
                    Schema.String.annotate({ description: "The links' title" }),
                  ),
                }).annotate({ description: "The employees' pay schedule" }),
              ),
              PaymentMethod: Schema.optionalKey(
                Schema.Literals([
                  'NotSet',
                  'Cash',
                  'Cheque',
                  'BACS',
                  'FasterPayments',
                  'Other',
                ]).annotate({ description: "The employees' payment method" }),
              ),
              PaymentToANonIndividual: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "The employees' payment to a non individual",
                }),
              ),
              Region: Schema.optionalKey(
                Schema.Literals(['NotSet', 'England', 'Scotland', 'Wales']).annotate({
                  description: "The employees' region",
                }),
              ),
              Revision: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The employees' revision",
                }),
              ),
              RuleExclusions: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({ description: "The employees' rule exclusions" }),
              ),
              Seconded: Schema.optionalKey(
                Schema.Literals([
                  'NotSet',
                  'Stay183DaysOrMore',
                  'StayLessThan183Days',
                  'InOutUk',
                ]).annotate({ description: "The employees' seconded" }),
              ),
              StartDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employees' start date" }),
              ),
              StarterDeclaration: Schema.optionalKey(
                Schema.Literals(['PreviouslyReported', 'A', 'B', 'C']).annotate({
                  description: "The employees' starter declaration",
                }),
              ),
              Territory: Schema.optionalKey(
                Schema.Literal('UnitedKingdom').annotate({
                  description: "The employees' territory",
                }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ description: "The employees' title" }),
              ),
              VeteranPeriodStartDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employees' veteran period start date" }),
              ),
              WorkingWeek: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({ description: "The employees' working week" }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdAEAssessmentAEAssessmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          AEAssessmentId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AEAssessmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdEmployeeEmployeeIdAEAssessmentAEAssessmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          AEAssessmentId: Schema.String,
          AEAssessment: Schema.optionalKey(
            Schema.Struct({
              Age: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The a e assessments' age",
                }),
              ),
              AssessmentCode: Schema.optionalKey(
                Schema.Literals([
                  'Excluded',
                  'EligibleJobHolder',
                  'NonEligibleJobHolder',
                  'EntitledWorker',
                ]).annotate({ description: "The a e assessments' assessment code" }),
              ),
              AssessmentDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The a e assessments' assessment date" }),
              ),
              AssessmentEvent: Schema.optionalKey(
                Schema.Literals([
                  'NonEnrolmentEvent',
                  'AutomaticEnrolment',
                  'OptIn',
                  'VoluntaryJoiner',
                  'ContractualEnrolment',
                ]).annotate({ description: "The a e assessments' assessment event" }),
              ),
              AssessmentOverride: Schema.optionalKey(
                Schema.Literals([
                  'None',
                  'OptOut',
                  'OptIn',
                  'VoluntaryJoiner',
                  'ContractualPension',
                  'CeasedMembership',
                  'Leaver',
                  'Excluded',
                ]).annotate({ description: "The a e assessments' assessment override" }),
              ),
              AssessmentResult: Schema.optionalKey(
                Schema.Literals(['Inconclusive', 'NoChange', 'Enrol', 'Exit']).annotate({
                  description: "The a e assessments' assessment result",
                }),
              ),
              IsMemberOfAlternativePensionScheme: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "The a e assessments' is member of alternative pension scheme",
                }),
              ),
              OptOutWindowEndDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The a e assessments' opt out window end date" }),
              ),
              QualifyingEarnings: Schema.optionalKey(
                Schema.Number.annotate({ description: "The a e assessments' qualifying earnings" }),
              ),
              ReenrolmentDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The a e assessments' reenrolment date" }),
              ),
              StatePensionAge: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The a e assessments' state pension age",
                }),
              ),
              StatePensionDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The a e assessments' state pension date" }),
              ),
              TaxPeriod: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The a e assessments' tax period",
                }),
              ),
              TaxYear: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The a e assessments' tax year",
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AEAssessmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdAEAssessmentAEAssessmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          AEAssessmentId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdAEAssessments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdEmployeeEmployeeIdAEAssessments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          AEAssessment: Schema.optionalKey(
            Schema.Struct({
              Age: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The a e assessments' age",
                }),
              ),
              AssessmentCode: Schema.optionalKey(
                Schema.Literals([
                  'Excluded',
                  'EligibleJobHolder',
                  'NonEligibleJobHolder',
                  'EntitledWorker',
                ]).annotate({ description: "The a e assessments' assessment code" }),
              ),
              AssessmentDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The a e assessments' assessment date" }),
              ),
              AssessmentEvent: Schema.optionalKey(
                Schema.Literals([
                  'NonEnrolmentEvent',
                  'AutomaticEnrolment',
                  'OptIn',
                  'VoluntaryJoiner',
                  'ContractualEnrolment',
                ]).annotate({ description: "The a e assessments' assessment event" }),
              ),
              AssessmentOverride: Schema.optionalKey(
                Schema.Literals([
                  'None',
                  'OptOut',
                  'OptIn',
                  'VoluntaryJoiner',
                  'ContractualPension',
                  'CeasedMembership',
                  'Leaver',
                  'Excluded',
                ]).annotate({ description: "The a e assessments' assessment override" }),
              ),
              AssessmentResult: Schema.optionalKey(
                Schema.Literals(['Inconclusive', 'NoChange', 'Enrol', 'Exit']).annotate({
                  description: "The a e assessments' assessment result",
                }),
              ),
              IsMemberOfAlternativePensionScheme: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "The a e assessments' is member of alternative pension scheme",
                }),
              ),
              OptOutWindowEndDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The a e assessments' opt out window end date" }),
              ),
              QualifyingEarnings: Schema.optionalKey(
                Schema.Number.annotate({ description: "The a e assessments' qualifying earnings" }),
              ),
              ReenrolmentDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The a e assessments' reenrolment date" }),
              ),
              StatePensionAge: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The a e assessments' state pension age",
                }),
              ),
              StatePensionDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The a e assessments' state pension date" }),
              ),
              TaxPeriod: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The a e assessments' tax period",
                }),
              ),
              TaxYear: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The a e assessments' tax year",
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdCommentaries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdCommentaryCommentaryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          CommentaryId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdJournalLines: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          PayInstructionId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayInstructionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          PayInstructionId: Schema.String,
          PayInstruction: Schema.optionalKey(
            Schema.Struct({
              Description: Schema.optionalKey(
                Schema.String.annotate({ description: "The pay instructions' description" }),
              ),
              EndDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The pay instructions' end date" }),
              ),
              PayLineTag: Schema.optionalKey(
                Schema.String.annotate({ description: "The pay instructions' pay line tag" }),
              ),
              StartDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The pay instructions' start date" }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayInstructionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          PayInstructionId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          PayInstructionId: Schema.String,
          PayInstruction: Schema.optionalKey(
            Schema.Struct({
              Description: Schema.optionalKey(
                Schema.String.annotate({ description: "The pay instructions' description" }),
              ),
              EndDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The pay instructions' end date" }),
              ),
              PayLineTag: Schema.optionalKey(
                Schema.String.annotate({ description: "The pay instructions' pay line tag" }),
              ),
              StartDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The pay instructions' start date" }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayInstructionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          PayInstructionId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          PayInstructionId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          PayInstructionId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          PayInstructionId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdEmployeeEmployeeIdPayInstructions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          PayInstruction: Schema.optionalKey(
            Schema.Struct({
              Description: Schema.optionalKey(
                Schema.String.annotate({ description: "The pay instructions' description" }),
              ),
              EndDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The pay instructions' end date" }),
              ),
              PayLineTag: Schema.optionalKey(
                Schema.String.annotate({ description: "The pay instructions' pay line tag" }),
              ),
              StartDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The pay instructions' start date" }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructionsTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructionsTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          PayLineId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayLineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          PayLineId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          PayLineId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          PayLineId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          PayLineId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayLines: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayLinesTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayLinesTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdRevisionRevisionNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          RevisionNumber: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdRevisionRevisionNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          RevisionNumber: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdRevisionRevisionNumberSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          RevisionNumber: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdRevisions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdRevisionsSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdSecretSecretId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          SecretId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeSecretSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdEmployeeEmployeeIdSecretSecretId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          SecretId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeSecretSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdSecretSecretId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          SecretId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdSecrets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdEmployeeEmployeeIdSecrets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdEmployeeEmployeeIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdTagTagIdEffectiveDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          TagId: Schema.String,
          EffectiveDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, EmployeeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdTagsEffectiveDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          EffectiveDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdEffectiveDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          EffectiveDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdEffectiveDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          EffectiveDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdEffectiveDateSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EmployeeId: Schema.String,
          EffectiveDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployees: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdEmployees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          Employee: Schema.optionalKey(
            Schema.Struct({
              AEAssessmentOverride: Schema.optionalKey(
                Schema.Literals([
                  'None',
                  'OptOut',
                  'OptIn',
                  'VoluntaryJoiner',
                  'ContractualPension',
                  'CeasedMembership',
                  'Leaver',
                  'Excluded',
                ]).annotate({ description: "The employees' a e assessment override" }),
              ),
              AEAssessmentOverrideDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employees' a e assessment override date" }),
              ),
              AEExclusionReasonCode: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({ description: "The employees' a e exclusion reason code" }),
              ),
              AEPostponementDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employees' a e postponement date" }),
              ),
              Address: Schema.optionalKey(
                Schema.Struct({
                  Address1: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 1" }),
                  ),
                  Address2: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 2" }),
                  ),
                  Address3: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 3" }),
                  ),
                  Address4: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 4" }),
                  ),
                  Country: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' country" }),
                  ),
                  Postcode: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' postcode" }),
                  ),
                }).annotate({ description: "The employees' address" }),
              ),
              BankAccount: Schema.optionalKey(
                Schema.Struct({
                  AccountName: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' account name" }),
                  ),
                  AccountNumber: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' account number" }),
                  ),
                  BranchName: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' branch name" }),
                  ),
                  Reference: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' reference" }),
                  ),
                  SortCode: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' sort code" }),
                  ),
                }).annotate({ description: "The employees' bank account" }),
              ),
              Code: Schema.optionalKey(
                Schema.String.annotate({ description: "The employees' code" }),
              ),
              DateOfBirth: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employees' date of birth" }),
              ),
              Deactivated: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The employees' deactivated" }),
              ),
              DirectorshipAppointmentDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employees' directorship appointment date" }),
              ),
              EEACitizen: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The employees' e e a citizen" }),
              ),
              EPM6: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The employees' e p m6" }),
              ),
              EffectiveDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employees' effective date" }),
              ),
              EmployeePartner: Schema.optionalKey(
                Schema.Struct({
                  FirstName: Schema.optionalKey(
                    Schema.String.annotate({ description: "The employee partners' first name" }),
                  ),
                  Initials: Schema.optionalKey(
                    Schema.String.annotate({ description: "The employee partners' initials" }),
                  ),
                  LastName: Schema.optionalKey(
                    Schema.String.annotate({ description: "The employee partners' last name" }),
                  ),
                  MiddleName: Schema.optionalKey(
                    Schema.String.annotate({ description: "The employee partners' middle name" }),
                  ),
                  NiNumber: Schema.optionalKey(
                    Schema.String.annotate({ description: "The employee partners' ni number" }),
                  ),
                }).annotate({ description: "The employees' employee partner" }),
              ),
              FirstName: Schema.optionalKey(
                Schema.String.annotate({ description: "The employees' the first name" }),
              ),
              Gender: Schema.optionalKey(
                Schema.Literals(['Unknown', 'Male', 'Female']).annotate({
                  description: "The employees' gender",
                }),
              ),
              HoursPerWeek: Schema.optionalKey(
                Schema.Number.annotate({ description: "The employees' hours per week" }),
              ),
              Initials: Schema.optionalKey(
                Schema.String.annotate({ description: "The employees' initials" }),
              ),
              IrregularEmployment: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The employees' irregular employment" }),
              ),
              IsAgencyWorker: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The employees' is agency worker" }),
              ),
              LastName: Schema.optionalKey(
                Schema.String.annotate({ description: "The employees' last name" }),
              ),
              LeaverReason: Schema.optionalKey(
                Schema.Literals([
                  'Resigned',
                  'Dismissed',
                  'Redundant',
                  'Retired',
                  'Deceased',
                  'LegalCustody',
                  'Other',
                ]).annotate({ description: "The employees' leaver reason" }),
              ),
              LeavingDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employees' leaving date" }),
              ),
              MaritalStatus: Schema.optionalKey(
                Schema.Literals(['NotSet', 'Single', 'Married', 'Divorced', 'Widowed']).annotate({
                  description: "The employees' marital status",
                }),
              ),
              MetaData: Schema.optionalKey(
                Schema.Struct({}).annotate({ description: "The employees' meta data" }),
              ),
              MiddleName: Schema.optionalKey(
                Schema.String.annotate({ description: "The employees' middle name" }),
              ),
              NextRevisionDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employees' next revision date" }),
              ),
              NiNumber: Schema.optionalKey(
                Schema.String.annotate({ description: "The employees' ni number" }),
              ),
              NicLiability: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({ description: "The employees' nic liability" }),
              ),
              OffPayrollWorker: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The employees' off payroll worker" }),
              ),
              OnStrike: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The employees' on strike" }),
              ),
              P45IssuedDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employees' p45 issued date" }),
              ),
              PassportNumber: Schema.optionalKey(
                Schema.String.annotate({ description: "The employees' passport number" }),
              ),
              PaySchedule: Schema.optionalKey(
                Schema.Struct({
                  '@href': Schema.optionalKey(
                    Schema.String.annotate({ description: "The links' href" }),
                  ),
                  '@rel': Schema.optionalKey(
                    Schema.String.annotate({ description: "The links' target type" }),
                  ),
                  '@title': Schema.optionalKey(
                    Schema.String.annotate({ description: "The links' title" }),
                  ),
                }).annotate({ description: "The employees' pay schedule" }),
              ),
              PaymentMethod: Schema.optionalKey(
                Schema.Literals([
                  'NotSet',
                  'Cash',
                  'Cheque',
                  'BACS',
                  'FasterPayments',
                  'Other',
                ]).annotate({ description: "The employees' payment method" }),
              ),
              PaymentToANonIndividual: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "The employees' payment to a non individual",
                }),
              ),
              Region: Schema.optionalKey(
                Schema.Literals(['NotSet', 'England', 'Scotland', 'Wales']).annotate({
                  description: "The employees' region",
                }),
              ),
              Revision: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The employees' revision",
                }),
              ),
              RuleExclusions: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({ description: "The employees' rule exclusions" }),
              ),
              Seconded: Schema.optionalKey(
                Schema.Literals([
                  'NotSet',
                  'Stay183DaysOrMore',
                  'StayLessThan183Days',
                  'InOutUk',
                ]).annotate({ description: "The employees' seconded" }),
              ),
              StartDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employees' start date" }),
              ),
              StarterDeclaration: Schema.optionalKey(
                Schema.Literals(['PreviouslyReported', 'A', 'B', 'C']).annotate({
                  description: "The employees' starter declaration",
                }),
              ),
              Territory: Schema.optionalKey(
                Schema.Literal('UnitedKingdom').annotate({
                  description: "The employees' territory",
                }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ description: "The employees' title" }),
              ),
              VeteranPeriodStartDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The employees' veteran period start date" }),
              ),
              WorkingWeek: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({ description: "The employees' working week" }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeesSummary: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeesTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String, TagId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeesTags: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeesEffectiveDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EffectiveDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeesEffectiveDateSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EffectiveDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, HolidaySchemeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HolidaySchemeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdHolidaySchemeHolidaySchemeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          HolidaySchemeId: Schema.String,
          HolidayScheme: Schema.optionalKey(
            Schema.Struct({
              AccrualPayCodes: Schema.optionalKey(
                Schema.Struct({
                  PayCode: Schema.optionalKey(Schema.Array(Schema.String)),
                }).annotate({ description: "The holiday schemes' accrual pay codes" }),
              ),
              AllowExceedAnnualEntitlement: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "The holiday schemes' allow exceed annual entitlement",
                }),
              ),
              AllowNegativeBalance: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "The holiday schemes' allow negative balance",
                }),
              ),
              AnnualEntitlementWeeks: Schema.optionalKey(
                Schema.Number.annotate({
                  description: "The holiday schemes' annual entitlement weeks",
                }),
              ),
              BankHolidayInclusive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "The holiday schemes' bank holiday inclusive",
                }),
              ),
              Code: Schema.optionalKey(
                Schema.String.annotate({ description: "The holiday schemes' code" }),
              ),
              EffectiveDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The holiday schemes' effective date" }),
              ),
              MaxCarryOverDays: Schema.optionalKey(
                Schema.Number.annotate({ description: "The holiday schemes' max carry over days" }),
              ),
              NextRevisionDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The holiday schemes' next revision date" }),
              ),
              OffsetPayment: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The holiday schemes' offset payment" }),
              ),
              Revision: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The holiday schemes' revision",
                }),
              ),
              SchemeCeasedDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The holiday schemes' scheme ceased date" }),
              ),
              SchemeKey: Schema.optionalKey(
                Schema.String.annotate({ description: "The holiday schemes' scheme key" }),
              ),
              SchemeName: Schema.optionalKey(
                Schema.String.annotate({ description: "The holiday schemes' scheme name" }),
              ),
              YearStartDay: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The holiday schemes' year start day",
                }),
              ),
              YearStartMonth: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The holiday schemes' year start month",
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HolidaySchemeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdHolidaySchemeHolidaySchemeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, HolidaySchemeId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdHolidaySchemeHolidaySchemeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          HolidaySchemeId: Schema.String,
          HolidayScheme: Schema.optionalKey(
            Schema.Struct({
              AccrualPayCodes: Schema.optionalKey(
                Schema.Struct({
                  PayCode: Schema.optionalKey(Schema.Array(Schema.String)),
                }).annotate({ description: "The holiday schemes' accrual pay codes" }),
              ),
              AllowExceedAnnualEntitlement: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "The holiday schemes' allow exceed annual entitlement",
                }),
              ),
              AllowNegativeBalance: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "The holiday schemes' allow negative balance",
                }),
              ),
              AnnualEntitlementWeeks: Schema.optionalKey(
                Schema.Number.annotate({
                  description: "The holiday schemes' annual entitlement weeks",
                }),
              ),
              BankHolidayInclusive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "The holiday schemes' bank holiday inclusive",
                }),
              ),
              Code: Schema.optionalKey(
                Schema.String.annotate({ description: "The holiday schemes' code" }),
              ),
              EffectiveDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The holiday schemes' effective date" }),
              ),
              MaxCarryOverDays: Schema.optionalKey(
                Schema.Number.annotate({ description: "The holiday schemes' max carry over days" }),
              ),
              NextRevisionDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The holiday schemes' next revision date" }),
              ),
              OffsetPayment: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The holiday schemes' offset payment" }),
              ),
              Revision: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The holiday schemes' revision",
                }),
              ),
              SchemeCeasedDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The holiday schemes' scheme ceased date" }),
              ),
              SchemeKey: Schema.optionalKey(
                Schema.String.annotate({ description: "The holiday schemes' scheme key" }),
              ),
              SchemeName: Schema.optionalKey(
                Schema.String.annotate({ description: "The holiday schemes' scheme name" }),
              ),
              YearStartDay: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The holiday schemes' year start day",
                }),
              ),
              YearStartMonth: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The holiday schemes' year start month",
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HolidaySchemeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdRevisionRevisionNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          HolidaySchemeId: Schema.String,
          RevisionNumber: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HolidaySchemeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdRevisionRevisionNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          HolidaySchemeId: Schema.String,
          RevisionNumber: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdRevisions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, HolidaySchemeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          HolidaySchemeId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          HolidaySchemeId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          HolidaySchemeId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagIdEffectiveDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          HolidaySchemeId: Schema.String,
          TagId: Schema.String,
          EffectiveDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, HolidaySchemeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagsEffectiveDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          HolidaySchemeId: Schema.String,
          EffectiveDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdEffectiveDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          HolidaySchemeId: Schema.String,
          EffectiveDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HolidaySchemeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdEffectiveDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          HolidaySchemeId: Schema.String,
          EffectiveDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdHolidaySchemes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          HolidayScheme: Schema.optionalKey(
            Schema.Struct({
              AccrualPayCodes: Schema.optionalKey(
                Schema.Struct({
                  PayCode: Schema.optionalKey(Schema.Array(Schema.String)),
                }).annotate({ description: "The holiday schemes' accrual pay codes" }),
              ),
              AllowExceedAnnualEntitlement: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "The holiday schemes' allow exceed annual entitlement",
                }),
              ),
              AllowNegativeBalance: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "The holiday schemes' allow negative balance",
                }),
              ),
              AnnualEntitlementWeeks: Schema.optionalKey(
                Schema.Number.annotate({
                  description: "The holiday schemes' annual entitlement weeks",
                }),
              ),
              BankHolidayInclusive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "The holiday schemes' bank holiday inclusive",
                }),
              ),
              Code: Schema.optionalKey(
                Schema.String.annotate({ description: "The holiday schemes' code" }),
              ),
              EffectiveDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The holiday schemes' effective date" }),
              ),
              MaxCarryOverDays: Schema.optionalKey(
                Schema.Number.annotate({ description: "The holiday schemes' max carry over days" }),
              ),
              NextRevisionDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The holiday schemes' next revision date" }),
              ),
              OffsetPayment: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The holiday schemes' offset payment" }),
              ),
              Revision: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The holiday schemes' revision",
                }),
              ),
              SchemeCeasedDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The holiday schemes' scheme ceased date" }),
              ),
              SchemeKey: Schema.optionalKey(
                Schema.String.annotate({ description: "The holiday schemes' scheme key" }),
              ),
              SchemeName: Schema.optionalKey(
                Schema.String.annotate({ description: "The holiday schemes' scheme name" }),
              ),
              YearStartDay: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The holiday schemes' year start day",
                }),
              ),
              YearStartMonth: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The holiday schemes' year start month",
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemesTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String, TagId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemesTags: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemesEffectiveDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EffectiveDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalInstructionJournalInstructionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, JournalInstructionId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JournalInstructionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdJournalInstructionJournalInstructionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, JournalInstructionId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JournalInstructionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdJournalInstructionJournalInstructionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, JournalInstructionId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalInstructions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdJournalInstructions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalLineJournalLineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, JournalLineId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JournalLineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalLineJournalLineIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          JournalLineId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdJournalLineJournalLineIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          JournalLineId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdJournalLineJournalLineIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          JournalLineId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalLineJournalLineIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, JournalLineId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalLines: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalLinesTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String, TagId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalLinesTags: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdNominalCodeNominalCodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, NominalCodeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NominalCodeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdNominalCodeNominalCodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          NominalCodeId: Schema.String,
          NominalCode: Schema.optionalKey(
            Schema.Struct({
              Description: Schema.optionalKey(
                Schema.String.annotate({ description: "The nominal codes' description" }),
              ),
              Key: Schema.optionalKey(
                Schema.String.annotate({ description: "The nominal codes' key" }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NominalCodeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdNominalCodeNominalCodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, NominalCodeId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdNominalCodeNominalCodeIdPayCodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, NominalCodeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdNominalCodes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdNominalCodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          NominalCode: Schema.optionalKey(
            Schema.Struct({
              Description: Schema.optionalKey(
                Schema.String.annotate({ description: "The nominal codes' description" }),
              ),
              Key: Schema.optionalKey(
                Schema.String.annotate({ description: "The nominal codes' key" }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodePayCodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, PayCodeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayCodeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdPayCodePayCodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PayCodeId: Schema.String,
          PayCode: Schema.optionalKey(
            Schema.Struct({
              Benefit: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The pay codes' benefit" }),
              ),
              Code: Schema.optionalKey(
                Schema.String.annotate({ description: "The pay codes' code" }),
              ),
              Description: Schema.optionalKey(
                Schema.String.annotate({ description: "The pay codes' description" }),
              ),
              EffectiveDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The pay codes' effective date" }),
              ),
              MetaData: Schema.optionalKey(
                Schema.Struct({}).annotate({ description: "The pay codes' meta data" }),
              ),
              NextRevisionDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The pay codes' next revision date" }),
              ),
              Niable: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The pay codes' niable" }),
              ),
              NominalCode: Schema.optionalKey(
                Schema.Struct({
                  '@href': Schema.optionalKey(
                    Schema.String.annotate({ description: "The links' href" }),
                  ),
                  '@rel': Schema.optionalKey(
                    Schema.String.annotate({ description: "The links' target type" }),
                  ),
                  '@title': Schema.optionalKey(
                    Schema.String.annotate({ description: "The links' title" }),
                  ),
                }).annotate({ description: "The pay codes' nominal code" }),
              ),
              NonArrestable: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The pay codes' non arrestable" }),
              ),
              Notional: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The pay codes' notional" }),
              ),
              Readonly: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The pay codes' readonly" }),
              ),
              Region: Schema.optionalKey(
                Schema.Literals(['NotSet', 'England', 'Scotland', 'Wales']).annotate({
                  description: "The pay codes' region",
                }),
              ),
              Revision: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The pay codes' revision",
                }),
              ),
              Taxable: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The pay codes' taxable" }),
              ),
              Territory: Schema.optionalKey(
                Schema.Literal('UnitedKingdom').annotate({
                  description: "The pay codes' territory",
                }),
              ),
              Type: Schema.optionalKey(
                Schema.Literals(['NotSet', 'Payment', 'Deduction']).annotate({
                  description: "The pay codes' type",
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayCodeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPayCodePayCodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, PayCodeId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdPayCodePayCodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PayCodeId: Schema.String,
          PayCode: Schema.optionalKey(
            Schema.Struct({
              Benefit: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The pay codes' benefit" }),
              ),
              Code: Schema.optionalKey(
                Schema.String.annotate({ description: "The pay codes' code" }),
              ),
              Description: Schema.optionalKey(
                Schema.String.annotate({ description: "The pay codes' description" }),
              ),
              EffectiveDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The pay codes' effective date" }),
              ),
              MetaData: Schema.optionalKey(
                Schema.Struct({}).annotate({ description: "The pay codes' meta data" }),
              ),
              NextRevisionDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The pay codes' next revision date" }),
              ),
              Niable: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The pay codes' niable" }),
              ),
              NominalCode: Schema.optionalKey(
                Schema.Struct({
                  '@href': Schema.optionalKey(
                    Schema.String.annotate({ description: "The links' href" }),
                  ),
                  '@rel': Schema.optionalKey(
                    Schema.String.annotate({ description: "The links' target type" }),
                  ),
                  '@title': Schema.optionalKey(
                    Schema.String.annotate({ description: "The links' title" }),
                  ),
                }).annotate({ description: "The pay codes' nominal code" }),
              ),
              NonArrestable: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The pay codes' non arrestable" }),
              ),
              Notional: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The pay codes' notional" }),
              ),
              Readonly: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The pay codes' readonly" }),
              ),
              Region: Schema.optionalKey(
                Schema.Literals(['NotSet', 'England', 'Scotland', 'Wales']).annotate({
                  description: "The pay codes' region",
                }),
              ),
              Revision: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The pay codes' revision",
                }),
              ),
              Taxable: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The pay codes' taxable" }),
              ),
              Territory: Schema.optionalKey(
                Schema.Literal('UnitedKingdom').annotate({
                  description: "The pay codes' territory",
                }),
              ),
              Type: Schema.optionalKey(
                Schema.Literals(['NotSet', 'Payment', 'Deduction']).annotate({
                  description: "The pay codes' type",
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayCodeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodePayCodeIdRevisionRevisionNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PayCodeId: Schema.String,
          RevisionNumber: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayCodeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPayCodePayCodeIdRevisionRevisionNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PayCodeId: Schema.String,
          RevisionNumber: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodePayCodeIdRevisions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, PayCodeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodePayCodeIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PayCodeId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdPayCodePayCodeIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PayCodeId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPayCodePayCodeIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PayCodeId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodePayCodeIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, PayCodeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodePayCodeIdEffectiveDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PayCodeId: Schema.String,
          EffectiveDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayCodeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPayCodePayCodeIdEffectiveDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PayCodeId: Schema.String,
          EffectiveDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdPayCodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PayCode: Schema.optionalKey(
            Schema.Struct({
              Benefit: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The pay codes' benefit" }),
              ),
              Code: Schema.optionalKey(
                Schema.String.annotate({ description: "The pay codes' code" }),
              ),
              Description: Schema.optionalKey(
                Schema.String.annotate({ description: "The pay codes' description" }),
              ),
              EffectiveDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The pay codes' effective date" }),
              ),
              MetaData: Schema.optionalKey(
                Schema.Struct({}).annotate({ description: "The pay codes' meta data" }),
              ),
              NextRevisionDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The pay codes' next revision date" }),
              ),
              Niable: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The pay codes' niable" }),
              ),
              NominalCode: Schema.optionalKey(
                Schema.Struct({
                  '@href': Schema.optionalKey(
                    Schema.String.annotate({ description: "The links' href" }),
                  ),
                  '@rel': Schema.optionalKey(
                    Schema.String.annotate({ description: "The links' target type" }),
                  ),
                  '@title': Schema.optionalKey(
                    Schema.String.annotate({ description: "The links' title" }),
                  ),
                }).annotate({ description: "The pay codes' nominal code" }),
              ),
              NonArrestable: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The pay codes' non arrestable" }),
              ),
              Notional: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The pay codes' notional" }),
              ),
              Readonly: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The pay codes' readonly" }),
              ),
              Region: Schema.optionalKey(
                Schema.Literals(['NotSet', 'England', 'Scotland', 'Wales']).annotate({
                  description: "The pay codes' region",
                }),
              ),
              Revision: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The pay codes' revision",
                }),
              ),
              Taxable: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The pay codes' taxable" }),
              ),
              Territory: Schema.optionalKey(
                Schema.Literal('UnitedKingdom').annotate({
                  description: "The pay codes' territory",
                }),
              ),
              Type: Schema.optionalKey(
                Schema.Literals(['NotSet', 'Payment', 'Deduction']).annotate({
                  description: "The pay codes' type",
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodesTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String, TagId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodesTags: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodesEffectiveDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EffectiveDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, PayScheduleId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayScheduleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdPaySchedulePayScheduleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PayScheduleId: Schema.String,
          PaySchedule: Schema.optionalKey(
            Schema.Struct({
              MetaData: Schema.optionalKey(
                Schema.Struct({}).annotate({ description: "The pay schedules' meta data" }),
              ),
              Name: Schema.optionalKey(
                Schema.String.annotate({ description: "The pay schedules' name" }),
              ),
              PayFrequency: Schema.optionalKey(
                Schema.Literals([
                  'Weekly',
                  'Monthly',
                  'TwoWeekly',
                  'FourWeekly',
                  'Yearly',
                ]).annotate({ description: "The pay schedules' pay frequency" }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayScheduleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPaySchedulePayScheduleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, PayScheduleId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdEmployees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, PayScheduleId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdEmployeesEffectiveDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PayScheduleId: Schema.String,
          EffectiveDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PayScheduleId: Schema.String,
          PayRunId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayRunSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PayScheduleId: Schema.String,
          PayRunId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdAEAssessments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PayScheduleId: Schema.String,
          PayRunId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdCommentaries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PayScheduleId: Schema.String,
          PayRunId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdEmployeeEmployeeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PayScheduleId: Schema.String,
          PayRunId: Schema.String,
          EmployeeId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdEmployeeEmployeeIdCommentary:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            EmployerId: Schema.String,
            PayScheduleId: Schema.String,
            PayRunId: Schema.String,
            EmployeeId: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(CommentarySchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdEmployees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PayScheduleId: Schema.String,
          PayRunId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdJournalLines: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PayScheduleId: Schema.String,
          PayRunId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdPayLines: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PayScheduleId: Schema.String,
          PayRunId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdReportLines: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PayScheduleId: Schema.String,
          PayRunId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PayScheduleId: Schema.String,
          PayRunId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PayScheduleId: Schema.String,
          PayRunId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PayScheduleId: Schema.String,
          PayRunId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PayScheduleId: Schema.String,
          PayRunId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, PayScheduleId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunsTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PayScheduleId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunsTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, PayScheduleId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PayScheduleId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdPaySchedulePayScheduleIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PayScheduleId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPaySchedulePayScheduleIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PayScheduleId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, PayScheduleId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdPaySchedules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PaySchedule: Schema.optionalKey(
            Schema.Struct({
              MetaData: Schema.optionalKey(
                Schema.Struct({}).annotate({ description: "The pay schedules' meta data" }),
              ),
              Name: Schema.optionalKey(
                Schema.String.annotate({ description: "The pay schedules' name" }),
              ),
              PayFrequency: Schema.optionalKey(
                Schema.Literals([
                  'Weekly',
                  'Monthly',
                  'TwoWeekly',
                  'FourWeekly',
                  'Yearly',
                ]).annotate({ description: "The pay schedules' pay frequency" }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulesTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String, TagId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulesTags: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPensionPensionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, PensionId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PensionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdPensionPensionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PensionId: Schema.String,
          Pension: Schema.optionalKey(
            Schema.Struct({
              AECompatible: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The pensions' a e compatible" }),
              ),
              Certification: Schema.optionalKey(
                Schema.Literals(['NotSet', 'Set1', 'Set2', 'Set3']).annotate({
                  description: "The pensions' certification",
                }),
              ),
              Code: Schema.optionalKey(
                Schema.String.annotate({ description: "The pensions' code" }),
              ),
              ContributionDeductionDay: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The pensions' contribution deduction day",
                }),
              ),
              EffectiveDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The pensions' effective date" }),
              ),
              EmployeeContributionCash: Schema.optionalKey(
                Schema.Number.annotate({ description: "The pensions' employee contribution cash" }),
              ),
              EmployeeContributionPercent: Schema.optionalKey(
                Schema.Number.annotate({
                  description: "The pensions' employee contribution percent",
                }),
              ),
              EmployerContributionCash: Schema.optionalKey(
                Schema.Number.annotate({ description: "The pensions' employer contribution cash" }),
              ),
              EmployerContributionPercent: Schema.optionalKey(
                Schema.Number.annotate({
                  description: "The pensions' employer contribution percent",
                }),
              ),
              EmployerNiSaving: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The pensions' employer ni saving" }),
              ),
              EmployerNiSavingPercentage: Schema.optionalKey(
                Schema.Number.annotate({
                  description: "The pensions' employer ni saving percentage",
                }),
              ),
              Group: Schema.optionalKey(
                Schema.String.annotate({ description: "The pensions' group" }),
              ),
              LowerThreshold: Schema.optionalKey(
                Schema.Number.annotate({ description: "The pensions' lower threshold" }),
              ),
              MetaData: Schema.optionalKey(
                Schema.Struct({}).annotate({ description: "The pensions' meta data" }),
              ),
              NextRevisionDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The pensions' next revision date" }),
              ),
              PensionablePayCodes: Schema.optionalKey(
                Schema.Struct({
                  PayCode: Schema.optionalKey(Schema.Array(Schema.String)),
                }).annotate({ description: "The pensions' pensionable pay codes" }),
              ),
              ProRataMethod: Schema.optionalKey(
                Schema.Literals([
                  'NotSet',
                  'Annual260Days',
                  'Annual365Days',
                  'AnnualQualifyingDays',
                  'DaysPerCalendarMonth',
                  'DaysPerTaxPeriod',
                  'WorkingDaysPerCalendarMonth',
                  'WeekDaysPerCalendarMonth',
                ]).annotate({ description: "The pensions' pro rata method" }),
              ),
              ProviderEmployerRef: Schema.optionalKey(
                Schema.String.annotate({ description: "The pensions' provider employer ref" }),
              ),
              ProviderName: Schema.optionalKey(
                Schema.String.annotate({ description: "The pensions' provider name" }),
              ),
              QualifyingPayCodes: Schema.optionalKey(
                Schema.Struct({
                  PayCode: Schema.optionalKey(Schema.Array(Schema.String)),
                }).annotate({ description: "The pensions' qualifying pay codes" }),
              ),
              RasRoundingOverride: Schema.optionalKey(
                Schema.Literals([
                  'NotSet',
                  'PennyUp',
                  'PennyDown',
                  'Bankers',
                  'FiveUp',
                  'FiveDown',
                  'Floor',
                  'Ceiling',
                ]).annotate({ description: "The pensions' ras rounding override" }),
              ),
              Revision: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The pensions' revision",
                }),
              ),
              RoundingOption: Schema.optionalKey(
                Schema.Literals([
                  'NotSet',
                  'PennyUp',
                  'PennyDown',
                  'Bankers',
                  'FiveUp',
                  'FiveDown',
                  'Floor',
                  'Ceiling',
                ]).annotate({ description: "The pensions' rounding option" }),
              ),
              SalarySacrifice: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The pensions' salary sacrifice" }),
              ),
              SchemeName: Schema.optionalKey(
                Schema.String.annotate({ description: "The pensions' scheme name" }),
              ),
              SubGroup: Schema.optionalKey(
                Schema.String.annotate({ description: "The pensions' sub group" }),
              ),
              TaxationMethod: Schema.optionalKey(
                Schema.Literals([
                  'NotSet',
                  'NetBased',
                  'ReliefAtSource',
                  'TaxReliefExcluded',
                ]).annotate({ description: "The pensions' taxation method" }),
              ),
              UpperThreshold: Schema.optionalKey(
                Schema.Number.annotate({ description: "The pensions' upper threshold" }),
              ),
              UseAEThresholds: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The pensions' use a e thresholds" }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PensionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPensionPensionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, PensionId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdPensionPensionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PensionId: Schema.String,
          Pension: Schema.optionalKey(
            Schema.Struct({
              AECompatible: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The pensions' a e compatible" }),
              ),
              Certification: Schema.optionalKey(
                Schema.Literals(['NotSet', 'Set1', 'Set2', 'Set3']).annotate({
                  description: "The pensions' certification",
                }),
              ),
              Code: Schema.optionalKey(
                Schema.String.annotate({ description: "The pensions' code" }),
              ),
              ContributionDeductionDay: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The pensions' contribution deduction day",
                }),
              ),
              EffectiveDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The pensions' effective date" }),
              ),
              EmployeeContributionCash: Schema.optionalKey(
                Schema.Number.annotate({ description: "The pensions' employee contribution cash" }),
              ),
              EmployeeContributionPercent: Schema.optionalKey(
                Schema.Number.annotate({
                  description: "The pensions' employee contribution percent",
                }),
              ),
              EmployerContributionCash: Schema.optionalKey(
                Schema.Number.annotate({ description: "The pensions' employer contribution cash" }),
              ),
              EmployerContributionPercent: Schema.optionalKey(
                Schema.Number.annotate({
                  description: "The pensions' employer contribution percent",
                }),
              ),
              EmployerNiSaving: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The pensions' employer ni saving" }),
              ),
              EmployerNiSavingPercentage: Schema.optionalKey(
                Schema.Number.annotate({
                  description: "The pensions' employer ni saving percentage",
                }),
              ),
              Group: Schema.optionalKey(
                Schema.String.annotate({ description: "The pensions' group" }),
              ),
              LowerThreshold: Schema.optionalKey(
                Schema.Number.annotate({ description: "The pensions' lower threshold" }),
              ),
              MetaData: Schema.optionalKey(
                Schema.Struct({}).annotate({ description: "The pensions' meta data" }),
              ),
              NextRevisionDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The pensions' next revision date" }),
              ),
              PensionablePayCodes: Schema.optionalKey(
                Schema.Struct({
                  PayCode: Schema.optionalKey(Schema.Array(Schema.String)),
                }).annotate({ description: "The pensions' pensionable pay codes" }),
              ),
              ProRataMethod: Schema.optionalKey(
                Schema.Literals([
                  'NotSet',
                  'Annual260Days',
                  'Annual365Days',
                  'AnnualQualifyingDays',
                  'DaysPerCalendarMonth',
                  'DaysPerTaxPeriod',
                  'WorkingDaysPerCalendarMonth',
                  'WeekDaysPerCalendarMonth',
                ]).annotate({ description: "The pensions' pro rata method" }),
              ),
              ProviderEmployerRef: Schema.optionalKey(
                Schema.String.annotate({ description: "The pensions' provider employer ref" }),
              ),
              ProviderName: Schema.optionalKey(
                Schema.String.annotate({ description: "The pensions' provider name" }),
              ),
              QualifyingPayCodes: Schema.optionalKey(
                Schema.Struct({
                  PayCode: Schema.optionalKey(Schema.Array(Schema.String)),
                }).annotate({ description: "The pensions' qualifying pay codes" }),
              ),
              RasRoundingOverride: Schema.optionalKey(
                Schema.Literals([
                  'NotSet',
                  'PennyUp',
                  'PennyDown',
                  'Bankers',
                  'FiveUp',
                  'FiveDown',
                  'Floor',
                  'Ceiling',
                ]).annotate({ description: "The pensions' ras rounding override" }),
              ),
              Revision: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The pensions' revision",
                }),
              ),
              RoundingOption: Schema.optionalKey(
                Schema.Literals([
                  'NotSet',
                  'PennyUp',
                  'PennyDown',
                  'Bankers',
                  'FiveUp',
                  'FiveDown',
                  'Floor',
                  'Ceiling',
                ]).annotate({ description: "The pensions' rounding option" }),
              ),
              SalarySacrifice: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The pensions' salary sacrifice" }),
              ),
              SchemeName: Schema.optionalKey(
                Schema.String.annotate({ description: "The pensions' scheme name" }),
              ),
              SubGroup: Schema.optionalKey(
                Schema.String.annotate({ description: "The pensions' sub group" }),
              ),
              TaxationMethod: Schema.optionalKey(
                Schema.Literals([
                  'NotSet',
                  'NetBased',
                  'ReliefAtSource',
                  'TaxReliefExcluded',
                ]).annotate({ description: "The pensions' taxation method" }),
              ),
              UpperThreshold: Schema.optionalKey(
                Schema.Number.annotate({ description: "The pensions' upper threshold" }),
              ),
              UseAEThresholds: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The pensions' use a e thresholds" }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PensionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPensionPensionIdRevisionRevisionNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PensionId: Schema.String,
          RevisionNumber: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PensionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPensionPensionIdRevisionRevisionNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PensionId: Schema.String,
          RevisionNumber: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPensionPensionIdRevisions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, PensionId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPensionPensionIdEffectiveDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PensionId: Schema.String,
          EffectiveDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PensionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPensionPensionIdEffectiveDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          PensionId: Schema.String,
          EffectiveDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPensions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdPensions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          Pension: Schema.optionalKey(
            Schema.Struct({
              AECompatible: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The pensions' a e compatible" }),
              ),
              Certification: Schema.optionalKey(
                Schema.Literals(['NotSet', 'Set1', 'Set2', 'Set3']).annotate({
                  description: "The pensions' certification",
                }),
              ),
              Code: Schema.optionalKey(
                Schema.String.annotate({ description: "The pensions' code" }),
              ),
              ContributionDeductionDay: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The pensions' contribution deduction day",
                }),
              ),
              EffectiveDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The pensions' effective date" }),
              ),
              EmployeeContributionCash: Schema.optionalKey(
                Schema.Number.annotate({ description: "The pensions' employee contribution cash" }),
              ),
              EmployeeContributionPercent: Schema.optionalKey(
                Schema.Number.annotate({
                  description: "The pensions' employee contribution percent",
                }),
              ),
              EmployerContributionCash: Schema.optionalKey(
                Schema.Number.annotate({ description: "The pensions' employer contribution cash" }),
              ),
              EmployerContributionPercent: Schema.optionalKey(
                Schema.Number.annotate({
                  description: "The pensions' employer contribution percent",
                }),
              ),
              EmployerNiSaving: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The pensions' employer ni saving" }),
              ),
              EmployerNiSavingPercentage: Schema.optionalKey(
                Schema.Number.annotate({
                  description: "The pensions' employer ni saving percentage",
                }),
              ),
              Group: Schema.optionalKey(
                Schema.String.annotate({ description: "The pensions' group" }),
              ),
              LowerThreshold: Schema.optionalKey(
                Schema.Number.annotate({ description: "The pensions' lower threshold" }),
              ),
              MetaData: Schema.optionalKey(
                Schema.Struct({}).annotate({ description: "The pensions' meta data" }),
              ),
              NextRevisionDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The pensions' next revision date" }),
              ),
              PensionablePayCodes: Schema.optionalKey(
                Schema.Struct({
                  PayCode: Schema.optionalKey(Schema.Array(Schema.String)),
                }).annotate({ description: "The pensions' pensionable pay codes" }),
              ),
              ProRataMethod: Schema.optionalKey(
                Schema.Literals([
                  'NotSet',
                  'Annual260Days',
                  'Annual365Days',
                  'AnnualQualifyingDays',
                  'DaysPerCalendarMonth',
                  'DaysPerTaxPeriod',
                  'WorkingDaysPerCalendarMonth',
                  'WeekDaysPerCalendarMonth',
                ]).annotate({ description: "The pensions' pro rata method" }),
              ),
              ProviderEmployerRef: Schema.optionalKey(
                Schema.String.annotate({ description: "The pensions' provider employer ref" }),
              ),
              ProviderName: Schema.optionalKey(
                Schema.String.annotate({ description: "The pensions' provider name" }),
              ),
              QualifyingPayCodes: Schema.optionalKey(
                Schema.Struct({
                  PayCode: Schema.optionalKey(Schema.Array(Schema.String)),
                }).annotate({ description: "The pensions' qualifying pay codes" }),
              ),
              RasRoundingOverride: Schema.optionalKey(
                Schema.Literals([
                  'NotSet',
                  'PennyUp',
                  'PennyDown',
                  'Bankers',
                  'FiveUp',
                  'FiveDown',
                  'Floor',
                  'Ceiling',
                ]).annotate({ description: "The pensions' ras rounding override" }),
              ),
              Revision: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The pensions' revision",
                }),
              ),
              RoundingOption: Schema.optionalKey(
                Schema.Literals([
                  'NotSet',
                  'PennyUp',
                  'PennyDown',
                  'Bankers',
                  'FiveUp',
                  'FiveDown',
                  'Floor',
                  'Ceiling',
                ]).annotate({ description: "The pensions' rounding option" }),
              ),
              SalarySacrifice: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The pensions' salary sacrifice" }),
              ),
              SchemeName: Schema.optionalKey(
                Schema.String.annotate({ description: "The pensions' scheme name" }),
              ),
              SubGroup: Schema.optionalKey(
                Schema.String.annotate({ description: "The pensions' sub group" }),
              ),
              TaxationMethod: Schema.optionalKey(
                Schema.Literals([
                  'NotSet',
                  'NetBased',
                  'ReliefAtSource',
                  'TaxReliefExcluded',
                ]).annotate({ description: "The pensions' taxation method" }),
              ),
              UpperThreshold: Schema.optionalKey(
                Schema.Number.annotate({ description: "The pensions' upper threshold" }),
              ),
              UseAEThresholds: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The pensions' use a e thresholds" }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPensionsEffectiveDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EffectiveDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdReportLineReportLineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, ReportLineId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportLineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdReportLines: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdReportingInstructionReportingInstructionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, ReportingInstructionId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportingInstructionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdReportingInstructionReportingInstructionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          ReportingInstructionId: Schema.String,
          ReportingInstruction: Schema.optionalKey(
            Schema.Struct({
              EndDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The reporting instructions' end date" }),
              ),
              StartDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The reporting instructions' start date" }),
              ),
              TaxMonth: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The reporting instructions' tax month",
                }),
              ),
              TaxYear: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The reporting instructions' tax year",
                }),
              ),
              Value: Schema.optionalKey(
                Schema.Number.annotate({ description: "The reporting instructions' value" }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportingInstructionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdReportingInstructionReportingInstructionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, ReportingInstructionId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdReportingInstructions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdReportingInstructions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          ReportingInstruction: Schema.optionalKey(
            Schema.Struct({
              EndDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The reporting instructions' end date" }),
              ),
              StartDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The reporting instructions' start date" }),
              ),
              TaxMonth: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The reporting instructions' tax month",
                }),
              ),
              TaxYear: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The reporting instructions' tax year",
                }),
              ),
              Value: Schema.optionalKey(
                Schema.Number.annotate({ description: "The reporting instructions' value" }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRevisionRevisionNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, RevisionNumber: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdRevisionRevisionNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, RevisionNumber: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRevisionRevisionNumberSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, RevisionNumber: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployerSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRevisions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRevisionsSummary: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactionRtiTransactionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, RtiTransactionId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RtiTransactionBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdRtiTransactionRtiTransactionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, RtiTransactionId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactionRtiTransactionIdSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, RtiTransactionId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RtiTransactionBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactionRtiTransactionIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          RtiTransactionId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdRtiTransactionRtiTransactionIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          RtiTransactionId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdRtiTransactionRtiTransactionIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          RtiTransactionId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactionRtiTransactionIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, RtiTransactionId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactionsSummary: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactionsTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String, TagId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactionsTags: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSecretSecretId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, SecretId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployerSecretSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdSecretSecretId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, SecretId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployerSecretSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSecretSecretId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, SecretId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSecrets: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdSecrets: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, SubContractorId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubContractorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdSubContractorSubContractorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          SubContractorId: Schema.String,
          SubContractor: Schema.optionalKey(
            Schema.Struct({
              Address: Schema.optionalKey(
                Schema.Struct({
                  Address1: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 1" }),
                  ),
                  Address2: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 2" }),
                  ),
                  Address3: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 3" }),
                  ),
                  Address4: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 4" }),
                  ),
                  Country: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' country" }),
                  ),
                  Postcode: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' postcode" }),
                  ),
                }).annotate({ description: "The sub contractors' address" }),
              ),
              BankAccount: Schema.optionalKey(
                Schema.Struct({
                  AccountName: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' account name" }),
                  ),
                  AccountNumber: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' account number" }),
                  ),
                  BranchName: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' branch name" }),
                  ),
                  Reference: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' reference" }),
                  ),
                  SortCode: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' sort code" }),
                  ),
                }).annotate({ description: "The sub contractors' bank account" }),
              ),
              BusinessType: Schema.optionalKey(
                Schema.Literals(['SoleTrader', 'Company', 'Partnership', 'Trust']).annotate({
                  description: "The sub contractors' business type",
                }),
              ),
              CompanyName: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' company name" }),
              ),
              CompanyRegistrationNumber: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The sub contractors' company registration number",
                }),
              ),
              Deactivated: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The sub contractors' deactivated" }),
              ),
              EffectiveDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The sub contractors' effective date" }),
              ),
              FirstName: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' first name" }),
              ),
              Initials: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' initials" }),
              ),
              LastName: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' last name" }),
              ),
              MetaData: Schema.optionalKey(
                Schema.Struct({}).annotate({ description: "The sub contractors' meta data" }),
              ),
              MiddleName: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' middle name" }),
              ),
              NextRevisionDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The sub contractors' next revision date" }),
              ),
              NiNumber: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' ni number" }),
              ),
              PartnershipName: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' partnership name" }),
              ),
              PartnershipUniqueTaxReference: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The sub contractors' partnership unique tax reference",
                }),
              ),
              PayFrequency: Schema.optionalKey(
                Schema.Literals(['Monthly', 'Weekly']).annotate({
                  description: "The sub contractors' pay frequency",
                }),
              ),
              PaymentMethod: Schema.optionalKey(
                Schema.Literals([
                  'NotSet',
                  'Cash',
                  'Cheque',
                  'BACS',
                  'FasterPayments',
                  'Other',
                ]).annotate({ description: "The sub contractors' payment method" }),
              ),
              Region: Schema.optionalKey(
                Schema.Literals(['NotSet', 'England', 'Scotland', 'Wales']).annotate({
                  description: "The sub contractors' region",
                }),
              ),
              Revision: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The sub contractors' revision",
                }),
              ),
              TaxationStatus: Schema.optionalKey(
                Schema.Literals(['Unmatched', 'Net', 'Gross']).annotate({
                  description: "The sub contractors' taxation status",
                }),
              ),
              Telephone: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' telephone" }),
              ),
              Territory: Schema.optionalKey(
                Schema.Literal('UnitedKingdom').annotate({
                  description: "The sub contractors' territory",
                }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' title" }),
              ),
              TradingName: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' trading name" }),
              ),
              UniqueTaxReference: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The sub contractors' unique tax reference",
                }),
              ),
              VatRegistered: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The sub contractors' vat registered" }),
              ),
              VatRegistrationNumber: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The sub contractors' vat registration number",
                }),
              ),
              VerificationDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: "The sub contractors' verification date" }),
              ),
              VerificationNumber: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' verification number" }),
              ),
              WorksNumber: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' works number" }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubContractorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSubContractorSubContractorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, SubContractorId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdSubContractorSubContractorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          SubContractorId: Schema.String,
          SubContractor: Schema.optionalKey(
            Schema.Struct({
              Address: Schema.optionalKey(
                Schema.Struct({
                  Address1: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 1" }),
                  ),
                  Address2: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 2" }),
                  ),
                  Address3: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 3" }),
                  ),
                  Address4: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 4" }),
                  ),
                  Country: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' country" }),
                  ),
                  Postcode: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' postcode" }),
                  ),
                }).annotate({ description: "The sub contractors' address" }),
              ),
              BankAccount: Schema.optionalKey(
                Schema.Struct({
                  AccountName: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' account name" }),
                  ),
                  AccountNumber: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' account number" }),
                  ),
                  BranchName: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' branch name" }),
                  ),
                  Reference: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' reference" }),
                  ),
                  SortCode: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' sort code" }),
                  ),
                }).annotate({ description: "The sub contractors' bank account" }),
              ),
              BusinessType: Schema.optionalKey(
                Schema.Literals(['SoleTrader', 'Company', 'Partnership', 'Trust']).annotate({
                  description: "The sub contractors' business type",
                }),
              ),
              CompanyName: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' company name" }),
              ),
              CompanyRegistrationNumber: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The sub contractors' company registration number",
                }),
              ),
              Deactivated: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The sub contractors' deactivated" }),
              ),
              EffectiveDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The sub contractors' effective date" }),
              ),
              FirstName: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' first name" }),
              ),
              Initials: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' initials" }),
              ),
              LastName: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' last name" }),
              ),
              MetaData: Schema.optionalKey(
                Schema.Struct({}).annotate({ description: "The sub contractors' meta data" }),
              ),
              MiddleName: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' middle name" }),
              ),
              NextRevisionDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The sub contractors' next revision date" }),
              ),
              NiNumber: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' ni number" }),
              ),
              PartnershipName: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' partnership name" }),
              ),
              PartnershipUniqueTaxReference: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The sub contractors' partnership unique tax reference",
                }),
              ),
              PayFrequency: Schema.optionalKey(
                Schema.Literals(['Monthly', 'Weekly']).annotate({
                  description: "The sub contractors' pay frequency",
                }),
              ),
              PaymentMethod: Schema.optionalKey(
                Schema.Literals([
                  'NotSet',
                  'Cash',
                  'Cheque',
                  'BACS',
                  'FasterPayments',
                  'Other',
                ]).annotate({ description: "The sub contractors' payment method" }),
              ),
              Region: Schema.optionalKey(
                Schema.Literals(['NotSet', 'England', 'Scotland', 'Wales']).annotate({
                  description: "The sub contractors' region",
                }),
              ),
              Revision: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The sub contractors' revision",
                }),
              ),
              TaxationStatus: Schema.optionalKey(
                Schema.Literals(['Unmatched', 'Net', 'Gross']).annotate({
                  description: "The sub contractors' taxation status",
                }),
              ),
              Telephone: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' telephone" }),
              ),
              Territory: Schema.optionalKey(
                Schema.Literal('UnitedKingdom').annotate({
                  description: "The sub contractors' territory",
                }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' title" }),
              ),
              TradingName: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' trading name" }),
              ),
              UniqueTaxReference: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The sub contractors' unique tax reference",
                }),
              ),
              VatRegistered: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The sub contractors' vat registered" }),
              ),
              VatRegistrationNumber: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The sub contractors' vat registration number",
                }),
              ),
              VerificationDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: "The sub contractors' verification date" }),
              ),
              VerificationNumber: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' verification number" }),
              ),
              WorksNumber: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' works number" }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubContractorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          SubContractorId: Schema.String,
          CisInstructionId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CisInstructionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          SubContractorId: Schema.String,
          CisInstructionId: Schema.String,
          CisInstruction: Schema.optionalKey(
            Schema.Struct({
              CisLineTag: Schema.optionalKey(
                Schema.String.annotate({ description: "The cis instructions' cis line tag" }),
              ),
              CisLineType: Schema.optionalKey(
                Schema.String.annotate({ description: "The cis instructions' cis line type" }),
              ),
              Description: Schema.optionalKey(
                Schema.String.annotate({ description: "The cis instructions' description" }),
              ),
              PayFrequency: Schema.optionalKey(
                Schema.Literals(['Monthly', 'Weekly']).annotate({
                  description: "The cis instructions' pay frequency",
                }),
              ),
              PeriodEnd: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The cis instructions' period end",
                }),
              ),
              PeriodStart: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The cis instructions' period start",
                }),
              ),
              TaxYearEnd: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The cis instructions' tax year end",
                }),
              ),
              TaxYearStart: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The cis instructions' tax year start",
                }),
              ),
              UOM: Schema.optionalKey(
                Schema.Literals([
                  'NotSet',
                  'Minute',
                  'Hour',
                  'Day',
                  'Week',
                  'Month',
                  'Year',
                  'Unit',
                ]).annotate({ description: "The cis instructions' u o m" }),
              ),
              Units: Schema.optionalKey(
                Schema.Number.annotate({ description: "The cis instructions' units" }),
              ),
              VAT: Schema.optionalKey(
                Schema.Number.annotate({ description: "The cis instructions' v a t" }),
              ),
              Value: Schema.optionalKey(
                Schema.Number.annotate({ description: "The cis instructions' value" }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CisInstructionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          SubContractorId: Schema.String,
          CisInstructionId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          SubContractorId: Schema.String,
          CisInstructionId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CisInstructionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagTagId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            EmployerId: Schema.String,
            SubContractorId: Schema.String,
            CisInstructionId: Schema.String,
            TagId: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(TagSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagTagId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            EmployerId: Schema.String,
            SubContractorId: Schema.String,
            CisInstructionId: Schema.String,
            TagId: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(TagSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagTagId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            EmployerId: Schema.String,
            SubContractorId: Schema.String,
            CisInstructionId: Schema.String,
            TagId: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          SubContractorId: Schema.String,
          CisInstructionId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, SubContractorId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdSubContractorSubContractorIdCisInstructions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          SubContractorId: Schema.String,
          CisInstruction: Schema.optionalKey(
            Schema.Struct({
              CisLineTag: Schema.optionalKey(
                Schema.String.annotate({ description: "The cis instructions' cis line tag" }),
              ),
              CisLineType: Schema.optionalKey(
                Schema.String.annotate({ description: "The cis instructions' cis line type" }),
              ),
              Description: Schema.optionalKey(
                Schema.String.annotate({ description: "The cis instructions' description" }),
              ),
              PayFrequency: Schema.optionalKey(
                Schema.Literals(['Monthly', 'Weekly']).annotate({
                  description: "The cis instructions' pay frequency",
                }),
              ),
              PeriodEnd: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The cis instructions' period end",
                }),
              ),
              PeriodStart: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The cis instructions' period start",
                }),
              ),
              TaxYearEnd: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The cis instructions' tax year end",
                }),
              ),
              TaxYearStart: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The cis instructions' tax year start",
                }),
              ),
              UOM: Schema.optionalKey(
                Schema.Literals([
                  'NotSet',
                  'Minute',
                  'Hour',
                  'Day',
                  'Week',
                  'Month',
                  'Year',
                  'Unit',
                ]).annotate({ description: "The cis instructions' u o m" }),
              ),
              Units: Schema.optionalKey(
                Schema.Number.annotate({ description: "The cis instructions' units" }),
              ),
              VAT: Schema.optionalKey(
                Schema.Number.annotate({ description: "The cis instructions' v a t" }),
              ),
              Value: Schema.optionalKey(
                Schema.Number.annotate({ description: "The cis instructions' value" }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructionsTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          SubContractorId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructionsTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, SubContractorId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          SubContractorId: Schema.String,
          CisLineId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CisLineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          SubContractorId: Schema.String,
          CisLineId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          SubContractorId: Schema.String,
          CisLineId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          SubContractorId: Schema.String,
          CisLineId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          SubContractorId: Schema.String,
          CisLineId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          SubContractorId: Schema.String,
          CisLineId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisLines: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, SubContractorId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisLinesTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          SubContractorId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisLinesTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, SubContractorId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdJournalLines: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, SubContractorId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdRevisionRevisionNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          SubContractorId: Schema.String,
          RevisionNumber: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubContractorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSubContractorSubContractorIdRevisionRevisionNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          SubContractorId: Schema.String,
          RevisionNumber: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdRevisions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, SubContractorId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          SubContractorId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdSubContractorSubContractorIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          SubContractorId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSubContractorSubContractorIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          SubContractorId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdTagTagIdEffectiveDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          SubContractorId: Schema.String,
          TagId: Schema.String,
          EffectiveDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, SubContractorId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdTagsEffectiveDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          SubContractorId: Schema.String,
          EffectiveDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdEffectiveDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          SubContractorId: Schema.String,
          EffectiveDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubContractorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSubContractorSubContractorIdEffectiveDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          SubContractorId: Schema.String,
          EffectiveDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractors: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdSubContractors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          SubContractor: Schema.optionalKey(
            Schema.Struct({
              Address: Schema.optionalKey(
                Schema.Struct({
                  Address1: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 1" }),
                  ),
                  Address2: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 2" }),
                  ),
                  Address3: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 3" }),
                  ),
                  Address4: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' line 4" }),
                  ),
                  Country: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' country" }),
                  ),
                  Postcode: Schema.optionalKey(
                    Schema.String.annotate({ description: "The addresss' postcode" }),
                  ),
                }).annotate({ description: "The sub contractors' address" }),
              ),
              BankAccount: Schema.optionalKey(
                Schema.Struct({
                  AccountName: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' account name" }),
                  ),
                  AccountNumber: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' account number" }),
                  ),
                  BranchName: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' branch name" }),
                  ),
                  Reference: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' reference" }),
                  ),
                  SortCode: Schema.optionalKey(
                    Schema.String.annotate({ description: "The bank accounts' sort code" }),
                  ),
                }).annotate({ description: "The sub contractors' bank account" }),
              ),
              BusinessType: Schema.optionalKey(
                Schema.Literals(['SoleTrader', 'Company', 'Partnership', 'Trust']).annotate({
                  description: "The sub contractors' business type",
                }),
              ),
              CompanyName: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' company name" }),
              ),
              CompanyRegistrationNumber: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The sub contractors' company registration number",
                }),
              ),
              Deactivated: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The sub contractors' deactivated" }),
              ),
              EffectiveDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The sub contractors' effective date" }),
              ),
              FirstName: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' first name" }),
              ),
              Initials: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' initials" }),
              ),
              LastName: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' last name" }),
              ),
              MetaData: Schema.optionalKey(
                Schema.Struct({}).annotate({ description: "The sub contractors' meta data" }),
              ),
              MiddleName: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' middle name" }),
              ),
              NextRevisionDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: "The sub contractors' next revision date" }),
              ),
              NiNumber: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' ni number" }),
              ),
              PartnershipName: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' partnership name" }),
              ),
              PartnershipUniqueTaxReference: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The sub contractors' partnership unique tax reference",
                }),
              ),
              PayFrequency: Schema.optionalKey(
                Schema.Literals(['Monthly', 'Weekly']).annotate({
                  description: "The sub contractors' pay frequency",
                }),
              ),
              PaymentMethod: Schema.optionalKey(
                Schema.Literals([
                  'NotSet',
                  'Cash',
                  'Cheque',
                  'BACS',
                  'FasterPayments',
                  'Other',
                ]).annotate({ description: "The sub contractors' payment method" }),
              ),
              Region: Schema.optionalKey(
                Schema.Literals(['NotSet', 'England', 'Scotland', 'Wales']).annotate({
                  description: "The sub contractors' region",
                }),
              ),
              Revision: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: "The sub contractors' revision",
                }),
              ),
              TaxationStatus: Schema.optionalKey(
                Schema.Literals(['Unmatched', 'Net', 'Gross']).annotate({
                  description: "The sub contractors' taxation status",
                }),
              ),
              Telephone: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' telephone" }),
              ),
              Territory: Schema.optionalKey(
                Schema.Literal('UnitedKingdom').annotate({
                  description: "The sub contractors' territory",
                }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' title" }),
              ),
              TradingName: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' trading name" }),
              ),
              UniqueTaxReference: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The sub contractors' unique tax reference",
                }),
              ),
              VatRegistered: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "The sub contractors' vat registered" }),
              ),
              VatRegistrationNumber: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The sub contractors' vat registration number",
                }),
              ),
              VerificationDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: "The sub contractors' verification date" }),
              ),
              VerificationNumber: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' verification number" }),
              ),
              WorksNumber: Schema.optionalKey(
                Schema.String.annotate({ description: "The sub contractors' works number" }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorsTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String, TagId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorsTags: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorsEffectiveDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EffectiveDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSummary: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(EmployerSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String, TagId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String, TagId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String, TagId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdTagTagIdEffectiveDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          TagId: Schema.String,
          EffectiveDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdTags: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdTagsEffectiveDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EffectiveDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, ThirdPartyTransactionId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ThirdPartyTransactionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, ThirdPartyTransactionId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          ThirdPartyTransactionId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          ThirdPartyTransactionId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          ThirdPartyTransactionId: Schema.String,
          TagId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerId: Schema.String, ThirdPartyTransactionId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdThirdPartyTransactions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdThirdPartyTransactionsTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String, TagId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdThirdPartyTransactionsTags: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ EmployerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEffectiveDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EffectiveDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEffectiveDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EffectiveDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEffectiveDateSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerId: Schema.String,
          EffectiveDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployerSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
