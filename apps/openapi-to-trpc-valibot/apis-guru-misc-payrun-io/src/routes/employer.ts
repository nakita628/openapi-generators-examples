import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ EmployerId: v.string() }))
    .output(EmployerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        Employer: v.optional(
          v.partial(
            v.object({
              Address: v.pipe(
                v.partial(
                  v.object({
                    Address1: v.pipe(v.string(), v.description("The addresss' line 1")),
                    Address2: v.pipe(v.string(), v.description("The addresss' line 2")),
                    Address3: v.pipe(v.string(), v.description("The addresss' line 3")),
                    Address4: v.pipe(v.string(), v.description("The addresss' line 4")),
                    Country: v.pipe(v.string(), v.description("The addresss' country")),
                    Postcode: v.pipe(v.string(), v.description("The addresss' postcode")),
                  }),
                ),
                v.description("The employers' address"),
              ),
              ApprenticeshipLevyAllowance: v.pipe(
                v.number(),
                v.description("The employers' apprenticeship levy allowance"),
              ),
              AutoEnrolment: v.pipe(
                v.partial(
                  v.object({
                    Pension: v.pipe(
                      v.partial(
                        v.object({
                          '@href': v.pipe(v.string(), v.description("The links' href")),
                          '@rel': v.pipe(v.string(), v.description("The links' target type")),
                          '@title': v.pipe(v.string(), v.description("The links' title")),
                        }),
                      ),
                      v.description("The employer auto enrolments' pension"),
                    ),
                    PostponementDate: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ),
                      v.description("The employer auto enrolments' postponement date"),
                    ),
                    PrimaryAddress: v.pipe(
                      v.partial(
                        v.object({
                          Address1: v.pipe(v.string(), v.description("The addresss' line 1")),
                          Address2: v.pipe(v.string(), v.description("The addresss' line 2")),
                          Address3: v.pipe(v.string(), v.description("The addresss' line 3")),
                          Address4: v.pipe(v.string(), v.description("The addresss' line 4")),
                          Country: v.pipe(v.string(), v.description("The addresss' country")),
                          Postcode: v.pipe(v.string(), v.description("The addresss' postcode")),
                        }),
                      ),
                      v.description("The employer auto enrolments' primary address"),
                    ),
                    PrimaryEmail: v.pipe(
                      v.string(),
                      v.description("The employer auto enrolments' primary email"),
                    ),
                    PrimaryFirstName: v.pipe(
                      v.string(),
                      v.description("The employer auto enrolments' primary first name"),
                    ),
                    PrimaryJobTitle: v.pipe(
                      v.string(),
                      v.description("The employer auto enrolments' primary job title"),
                    ),
                    PrimaryLastName: v.pipe(
                      v.string(),
                      v.description("The employer auto enrolments' primary last name"),
                    ),
                    PrimaryTelephone: v.pipe(
                      v.string(),
                      v.description("The employer auto enrolments' primary telephone"),
                    ),
                    ReEnrolmentDayOffset: v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description("The employer auto enrolments' re enrolment day offset"),
                    ),
                    ReEnrolmentMonthOffset: v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description("The employer auto enrolments' re enrolment month offset"),
                    ),
                    RecentOptOutReEnrolmentExcluded: v.pipe(
                      v.boolean(),
                      v.description(
                        "The employer auto enrolments' recent opt out re enrolment excluded",
                      ),
                    ),
                    SecondaryAddress: v.pipe(
                      v.partial(
                        v.object({
                          Address1: v.pipe(v.string(), v.description("The addresss' line 1")),
                          Address2: v.pipe(v.string(), v.description("The addresss' line 2")),
                          Address3: v.pipe(v.string(), v.description("The addresss' line 3")),
                          Address4: v.pipe(v.string(), v.description("The addresss' line 4")),
                          Country: v.pipe(v.string(), v.description("The addresss' country")),
                          Postcode: v.pipe(v.string(), v.description("The addresss' postcode")),
                        }),
                      ),
                      v.description("The employer auto enrolments' secondary address"),
                    ),
                    SecondaryEmail: v.pipe(
                      v.string(),
                      v.description("The employer auto enrolments' secondary email"),
                    ),
                    SecondaryFirstName: v.pipe(
                      v.string(),
                      v.description("The employer auto enrolments' secondary first name"),
                    ),
                    SecondaryJobTitle: v.pipe(
                      v.string(),
                      v.description("The employer auto enrolments' secondary job title"),
                    ),
                    SecondaryLastName: v.pipe(
                      v.string(),
                      v.description("The employer auto enrolments' secondary last name"),
                    ),
                    SecondaryTelephone: v.pipe(
                      v.string(),
                      v.description("The employer auto enrolments' secondary telephone"),
                    ),
                    StagingDate: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ),
                      v.description("The employer auto enrolments' staging date"),
                    ),
                  }),
                ),
                v.description("The employers' auto enrolment"),
              ),
              BacsServiceUserNumber: v.pipe(
                v.string(),
                v.description("The employers' bacs service user number"),
              ),
              BankAccount: v.pipe(
                v.partial(
                  v.object({
                    AccountName: v.pipe(
                      v.string(),
                      v.description("The bank accounts' account name"),
                    ),
                    AccountNumber: v.pipe(
                      v.string(),
                      v.description("The bank accounts' account number"),
                    ),
                    BranchName: v.pipe(v.string(), v.description("The bank accounts' branch name")),
                    Reference: v.pipe(v.string(), v.description("The bank accounts' reference")),
                    SortCode: v.pipe(v.string(), v.description("The bank accounts' sort code")),
                  }),
                ),
                v.description("The employers' bank account"),
              ),
              CalculateApprenticeshipLevy: v.pipe(
                v.boolean(),
                v.description("The employers' calculate apprenticeship levy"),
              ),
              ClaimEmploymentAllowance: v.pipe(
                v.boolean(),
                v.description("The employers' claim employment allowance"),
              ),
              ClaimSmallEmployerRelief: v.pipe(
                v.boolean(),
                v.description("The employers' claim small employer relief"),
              ),
              EffectiveDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employers' effective date"),
              ),
              HmrcSettings: v.pipe(
                v.partial(
                  v.object({
                    AccountingOfficeRef: v.pipe(
                      v.string(),
                      v.description("The hmrc settingss' accounting office ref"),
                    ),
                    COTAXRef: v.pipe(
                      v.string(),
                      v.description("The hmrc settingss' c o t a x ref"),
                    ),
                    ContactEmail: v.pipe(
                      v.string(),
                      v.description("The hmrc settingss' contact email"),
                    ),
                    ContactFax: v.pipe(
                      v.string(),
                      v.description("The hmrc settingss' contact fax"),
                    ),
                    ContactFirstName: v.pipe(
                      v.string(),
                      v.description("The hmrc settingss' contact first name"),
                    ),
                    ContactLastName: v.pipe(
                      v.string(),
                      v.description("The hmrc settingss' contact last name"),
                    ),
                    ContactTelephone: v.pipe(
                      v.string(),
                      v.description("The hmrc settingss' contact telephone"),
                    ),
                    EmploymentAllowanceOverride: v.pipe(
                      v.number(),
                      v.description("The hmrc settingss' employment allowance override"),
                    ),
                    Password: v.pipe(v.string(), v.description("The hmrc settingss' password")),
                    SAUTR: v.pipe(v.string(), v.description("The hmrc settingss' s a u t r")),
                    Sender: v.pipe(
                      v.picklist([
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
                      ]),
                      v.description("The hmrc settingss' sender"),
                    ),
                    SenderId: v.pipe(v.string(), v.description("The hmrc settingss' sender id")),
                    StateAidSector: v.pipe(
                      v.picklist([
                        'Agriculture',
                        'FisheriesAquaculture',
                        'RoadTransport',
                        'Industrial',
                        'NotApplicable',
                      ]),
                      v.description("The hmrc settingss' state aid sector"),
                    ),
                    TaxOfficeNumber: v.pipe(
                      v.string(),
                      v.description("The hmrc settingss' tax office number"),
                    ),
                    TaxOfficeReference: v.pipe(
                      v.string(),
                      v.description("The hmrc settingss' tax office reference"),
                    ),
                  }),
                ),
                v.description("The employers' hmrc settings"),
              ),
              MetaData: v.pipe(v.partial(v.object({})), v.description("The employers' meta data")),
              Name: v.pipe(v.string(), v.description("The employers' name")),
              NextRevisionDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employers' next revision date"),
              ),
              Region: v.pipe(
                v.picklist(['NotSet', 'England', 'Scotland', 'Wales']),
                v.description("The employers' region"),
              ),
              Revision: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The employers' revision"),
              ),
              RuleExclusions: v.pipe(
                v.picklist([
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
                ]),
                v.description("The employers' rule exclusions"),
              ),
              Territory: v.pipe(
                v.literal('UnitedKingdom'),
                v.description("The employers' territory"),
              ),
            }),
          ),
        ),
      }),
    )
    .output(EmployerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerId: t.procedure.input(v.object({ EmployerId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchEmployerEmployerId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        Employer: v.optional(
          v.partial(
            v.object({
              Address: v.pipe(
                v.partial(
                  v.object({
                    Address1: v.pipe(v.string(), v.description("The addresss' line 1")),
                    Address2: v.pipe(v.string(), v.description("The addresss' line 2")),
                    Address3: v.pipe(v.string(), v.description("The addresss' line 3")),
                    Address4: v.pipe(v.string(), v.description("The addresss' line 4")),
                    Country: v.pipe(v.string(), v.description("The addresss' country")),
                    Postcode: v.pipe(v.string(), v.description("The addresss' postcode")),
                  }),
                ),
                v.description("The employers' address"),
              ),
              ApprenticeshipLevyAllowance: v.pipe(
                v.number(),
                v.description("The employers' apprenticeship levy allowance"),
              ),
              AutoEnrolment: v.pipe(
                v.partial(
                  v.object({
                    Pension: v.pipe(
                      v.partial(
                        v.object({
                          '@href': v.pipe(v.string(), v.description("The links' href")),
                          '@rel': v.pipe(v.string(), v.description("The links' target type")),
                          '@title': v.pipe(v.string(), v.description("The links' title")),
                        }),
                      ),
                      v.description("The employer auto enrolments' pension"),
                    ),
                    PostponementDate: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ),
                      v.description("The employer auto enrolments' postponement date"),
                    ),
                    PrimaryAddress: v.pipe(
                      v.partial(
                        v.object({
                          Address1: v.pipe(v.string(), v.description("The addresss' line 1")),
                          Address2: v.pipe(v.string(), v.description("The addresss' line 2")),
                          Address3: v.pipe(v.string(), v.description("The addresss' line 3")),
                          Address4: v.pipe(v.string(), v.description("The addresss' line 4")),
                          Country: v.pipe(v.string(), v.description("The addresss' country")),
                          Postcode: v.pipe(v.string(), v.description("The addresss' postcode")),
                        }),
                      ),
                      v.description("The employer auto enrolments' primary address"),
                    ),
                    PrimaryEmail: v.pipe(
                      v.string(),
                      v.description("The employer auto enrolments' primary email"),
                    ),
                    PrimaryFirstName: v.pipe(
                      v.string(),
                      v.description("The employer auto enrolments' primary first name"),
                    ),
                    PrimaryJobTitle: v.pipe(
                      v.string(),
                      v.description("The employer auto enrolments' primary job title"),
                    ),
                    PrimaryLastName: v.pipe(
                      v.string(),
                      v.description("The employer auto enrolments' primary last name"),
                    ),
                    PrimaryTelephone: v.pipe(
                      v.string(),
                      v.description("The employer auto enrolments' primary telephone"),
                    ),
                    ReEnrolmentDayOffset: v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description("The employer auto enrolments' re enrolment day offset"),
                    ),
                    ReEnrolmentMonthOffset: v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description("The employer auto enrolments' re enrolment month offset"),
                    ),
                    RecentOptOutReEnrolmentExcluded: v.pipe(
                      v.boolean(),
                      v.description(
                        "The employer auto enrolments' recent opt out re enrolment excluded",
                      ),
                    ),
                    SecondaryAddress: v.pipe(
                      v.partial(
                        v.object({
                          Address1: v.pipe(v.string(), v.description("The addresss' line 1")),
                          Address2: v.pipe(v.string(), v.description("The addresss' line 2")),
                          Address3: v.pipe(v.string(), v.description("The addresss' line 3")),
                          Address4: v.pipe(v.string(), v.description("The addresss' line 4")),
                          Country: v.pipe(v.string(), v.description("The addresss' country")),
                          Postcode: v.pipe(v.string(), v.description("The addresss' postcode")),
                        }),
                      ),
                      v.description("The employer auto enrolments' secondary address"),
                    ),
                    SecondaryEmail: v.pipe(
                      v.string(),
                      v.description("The employer auto enrolments' secondary email"),
                    ),
                    SecondaryFirstName: v.pipe(
                      v.string(),
                      v.description("The employer auto enrolments' secondary first name"),
                    ),
                    SecondaryJobTitle: v.pipe(
                      v.string(),
                      v.description("The employer auto enrolments' secondary job title"),
                    ),
                    SecondaryLastName: v.pipe(
                      v.string(),
                      v.description("The employer auto enrolments' secondary last name"),
                    ),
                    SecondaryTelephone: v.pipe(
                      v.string(),
                      v.description("The employer auto enrolments' secondary telephone"),
                    ),
                    StagingDate: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ),
                      v.description("The employer auto enrolments' staging date"),
                    ),
                  }),
                ),
                v.description("The employers' auto enrolment"),
              ),
              BacsServiceUserNumber: v.pipe(
                v.string(),
                v.description("The employers' bacs service user number"),
              ),
              BankAccount: v.pipe(
                v.partial(
                  v.object({
                    AccountName: v.pipe(
                      v.string(),
                      v.description("The bank accounts' account name"),
                    ),
                    AccountNumber: v.pipe(
                      v.string(),
                      v.description("The bank accounts' account number"),
                    ),
                    BranchName: v.pipe(v.string(), v.description("The bank accounts' branch name")),
                    Reference: v.pipe(v.string(), v.description("The bank accounts' reference")),
                    SortCode: v.pipe(v.string(), v.description("The bank accounts' sort code")),
                  }),
                ),
                v.description("The employers' bank account"),
              ),
              CalculateApprenticeshipLevy: v.pipe(
                v.boolean(),
                v.description("The employers' calculate apprenticeship levy"),
              ),
              ClaimEmploymentAllowance: v.pipe(
                v.boolean(),
                v.description("The employers' claim employment allowance"),
              ),
              ClaimSmallEmployerRelief: v.pipe(
                v.boolean(),
                v.description("The employers' claim small employer relief"),
              ),
              EffectiveDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employers' effective date"),
              ),
              HmrcSettings: v.pipe(
                v.partial(
                  v.object({
                    AccountingOfficeRef: v.pipe(
                      v.string(),
                      v.description("The hmrc settingss' accounting office ref"),
                    ),
                    COTAXRef: v.pipe(
                      v.string(),
                      v.description("The hmrc settingss' c o t a x ref"),
                    ),
                    ContactEmail: v.pipe(
                      v.string(),
                      v.description("The hmrc settingss' contact email"),
                    ),
                    ContactFax: v.pipe(
                      v.string(),
                      v.description("The hmrc settingss' contact fax"),
                    ),
                    ContactFirstName: v.pipe(
                      v.string(),
                      v.description("The hmrc settingss' contact first name"),
                    ),
                    ContactLastName: v.pipe(
                      v.string(),
                      v.description("The hmrc settingss' contact last name"),
                    ),
                    ContactTelephone: v.pipe(
                      v.string(),
                      v.description("The hmrc settingss' contact telephone"),
                    ),
                    EmploymentAllowanceOverride: v.pipe(
                      v.number(),
                      v.description("The hmrc settingss' employment allowance override"),
                    ),
                    Password: v.pipe(v.string(), v.description("The hmrc settingss' password")),
                    SAUTR: v.pipe(v.string(), v.description("The hmrc settingss' s a u t r")),
                    Sender: v.pipe(
                      v.picklist([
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
                      ]),
                      v.description("The hmrc settingss' sender"),
                    ),
                    SenderId: v.pipe(v.string(), v.description("The hmrc settingss' sender id")),
                    StateAidSector: v.pipe(
                      v.picklist([
                        'Agriculture',
                        'FisheriesAquaculture',
                        'RoadTransport',
                        'Industrial',
                        'NotApplicable',
                      ]),
                      v.description("The hmrc settingss' state aid sector"),
                    ),
                    TaxOfficeNumber: v.pipe(
                      v.string(),
                      v.description("The hmrc settingss' tax office number"),
                    ),
                    TaxOfficeReference: v.pipe(
                      v.string(),
                      v.description("The hmrc settingss' tax office reference"),
                    ),
                  }),
                ),
                v.description("The employers' hmrc settings"),
              ),
              MetaData: v.pipe(v.partial(v.object({})), v.description("The employers' meta data")),
              Name: v.pipe(v.string(), v.description("The employers' name")),
              NextRevisionDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employers' next revision date"),
              ),
              Region: v.pipe(
                v.picklist(['NotSet', 'England', 'Scotland', 'Wales']),
                v.description("The employers' region"),
              ),
              Revision: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The employers' revision"),
              ),
              RuleExclusions: v.pipe(
                v.picklist([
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
                ]),
                v.description("The employers' rule exclusions"),
              ),
              Territory: v.pipe(
                v.literal('UnitedKingdom'),
                v.description("The employers' territory"),
              ),
            }),
          ),
        ),
      }),
    )
    .output(EmployerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisLineTypeCisLineTypeId: t.procedure
    .input(v.object({ EmployerId: v.string(), CisLineTypeId: v.string() }))
    .output(CisLineTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdCisLineTypeCisLineTypeId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        CisLineTypeId: v.string(),
        CisLineType: v.optional(
          v.partial(
            v.object({
              Description: v.pipe(v.string(), v.description("The cis line types' description")),
              LineType: v.pipe(v.string(), v.description("The cis line types' line type")),
              NominalCode: v.pipe(
                v.partial(
                  v.object({
                    '@href': v.pipe(v.string(), v.description("The links' href")),
                    '@rel': v.pipe(v.string(), v.description("The links' target type")),
                    '@title': v.pipe(v.string(), v.description("The links' title")),
                  }),
                ),
                v.description("The cis line types' nominal code"),
              ),
              TaxTreatment: v.pipe(
                v.picklist(['Taxable', 'NonTaxable', 'Notional', 'Materials']),
                v.description("The cis line types' tax treatment"),
              ),
            }),
          ),
        ),
      }),
    )
    .output(CisLineTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdCisLineTypeCisLineTypeId: t.procedure
    .input(v.object({ EmployerId: v.string(), CisLineTypeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), CisLineTypeId: v.string(), TagId: v.string() }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), CisLineTypeId: v.string(), TagId: v.string() }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), CisLineTypeId: v.string(), TagId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisLineTypeCisLineTypeIdTags: t.procedure
    .input(v.object({ EmployerId: v.string(), CisLineTypeId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisLineTypes: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdCisLineTypes: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        CisLineType: v.optional(
          v.partial(
            v.object({
              Description: v.pipe(v.string(), v.description("The cis line types' description")),
              LineType: v.pipe(v.string(), v.description("The cis line types' line type")),
              NominalCode: v.pipe(
                v.partial(
                  v.object({
                    '@href': v.pipe(v.string(), v.description("The links' href")),
                    '@rel': v.pipe(v.string(), v.description("The links' target type")),
                    '@title': v.pipe(v.string(), v.description("The links' title")),
                  }),
                ),
                v.description("The cis line types' nominal code"),
              ),
              TaxTreatment: v.pipe(
                v.picklist(['Taxable', 'NonTaxable', 'Notional', 'Materials']),
                v.description("The cis line types' tax treatment"),
              ),
            }),
          ),
        ),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisLineTypesTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), TagId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisLineTypesTags: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisTransactionCisTransactionId: t.procedure
    .input(v.object({ EmployerId: v.string(), CisTransactionId: v.string() }))
    .output(CisTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdCisTransactionCisTransactionId: t.procedure
    .input(v.object({ EmployerId: v.string(), CisTransactionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisTransactions: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdDpsMessageDpsMessageId: t.procedure
    .input(v.object({ EmployerId: v.string(), DpsMessageId: v.string() }))
    .output(DpsMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdDpsMessageDpsMessageId: t.procedure
    .input(v.object({ EmployerId: v.string(), DpsMessageId: v.string() }))
    .output(DpsMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdDpsMessageDpsMessageId: t.procedure
    .input(v.object({ EmployerId: v.string(), DpsMessageId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdDpsMessageDpsMessageId: t.procedure
    .input(v.object({ EmployerId: v.string(), DpsMessageId: v.string() }))
    .output(DpsMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdDpsMessages: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdDpsMessages: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeId: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() }))
    .output(EmployeeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdEmployeeEmployeeId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        Employee: v.optional(
          v.partial(
            v.object({
              AEAssessmentOverride: v.pipe(
                v.picklist([
                  'None',
                  'OptOut',
                  'OptIn',
                  'VoluntaryJoiner',
                  'ContractualPension',
                  'CeasedMembership',
                  'Leaver',
                  'Excluded',
                ]),
                v.description("The employees' a e assessment override"),
              ),
              AEAssessmentOverrideDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employees' a e assessment override date"),
              ),
              AEExclusionReasonCode: v.pipe(
                v.picklist([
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
                ]),
                v.description("The employees' a e exclusion reason code"),
              ),
              AEPostponementDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employees' a e postponement date"),
              ),
              Address: v.pipe(
                v.partial(
                  v.object({
                    Address1: v.pipe(v.string(), v.description("The addresss' line 1")),
                    Address2: v.pipe(v.string(), v.description("The addresss' line 2")),
                    Address3: v.pipe(v.string(), v.description("The addresss' line 3")),
                    Address4: v.pipe(v.string(), v.description("The addresss' line 4")),
                    Country: v.pipe(v.string(), v.description("The addresss' country")),
                    Postcode: v.pipe(v.string(), v.description("The addresss' postcode")),
                  }),
                ),
                v.description("The employees' address"),
              ),
              BankAccount: v.pipe(
                v.partial(
                  v.object({
                    AccountName: v.pipe(
                      v.string(),
                      v.description("The bank accounts' account name"),
                    ),
                    AccountNumber: v.pipe(
                      v.string(),
                      v.description("The bank accounts' account number"),
                    ),
                    BranchName: v.pipe(v.string(), v.description("The bank accounts' branch name")),
                    Reference: v.pipe(v.string(), v.description("The bank accounts' reference")),
                    SortCode: v.pipe(v.string(), v.description("The bank accounts' sort code")),
                  }),
                ),
                v.description("The employees' bank account"),
              ),
              Code: v.pipe(v.string(), v.description("The employees' code")),
              DateOfBirth: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employees' date of birth"),
              ),
              Deactivated: v.pipe(v.boolean(), v.description("The employees' deactivated")),
              DirectorshipAppointmentDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employees' directorship appointment date"),
              ),
              EEACitizen: v.pipe(v.boolean(), v.description("The employees' e e a citizen")),
              EPM6: v.pipe(v.boolean(), v.description("The employees' e p m6")),
              EffectiveDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employees' effective date"),
              ),
              EmployeePartner: v.pipe(
                v.partial(
                  v.object({
                    FirstName: v.pipe(
                      v.string(),
                      v.description("The employee partners' first name"),
                    ),
                    Initials: v.pipe(v.string(), v.description("The employee partners' initials")),
                    LastName: v.pipe(v.string(), v.description("The employee partners' last name")),
                    MiddleName: v.pipe(
                      v.string(),
                      v.description("The employee partners' middle name"),
                    ),
                    NiNumber: v.pipe(v.string(), v.description("The employee partners' ni number")),
                  }),
                ),
                v.description("The employees' employee partner"),
              ),
              FirstName: v.pipe(v.string(), v.description("The employees' the first name")),
              Gender: v.pipe(
                v.picklist(['Unknown', 'Male', 'Female']),
                v.description("The employees' gender"),
              ),
              HoursPerWeek: v.pipe(v.number(), v.description("The employees' hours per week")),
              Initials: v.pipe(v.string(), v.description("The employees' initials")),
              IrregularEmployment: v.pipe(
                v.boolean(),
                v.description("The employees' irregular employment"),
              ),
              IsAgencyWorker: v.pipe(v.boolean(), v.description("The employees' is agency worker")),
              LastName: v.pipe(v.string(), v.description("The employees' last name")),
              LeaverReason: v.pipe(
                v.picklist([
                  'Resigned',
                  'Dismissed',
                  'Redundant',
                  'Retired',
                  'Deceased',
                  'LegalCustody',
                  'Other',
                ]),
                v.description("The employees' leaver reason"),
              ),
              LeavingDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employees' leaving date"),
              ),
              MaritalStatus: v.pipe(
                v.picklist(['NotSet', 'Single', 'Married', 'Divorced', 'Widowed']),
                v.description("The employees' marital status"),
              ),
              MetaData: v.pipe(v.partial(v.object({})), v.description("The employees' meta data")),
              MiddleName: v.pipe(v.string(), v.description("The employees' middle name")),
              NextRevisionDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employees' next revision date"),
              ),
              NiNumber: v.pipe(v.string(), v.description("The employees' ni number")),
              NicLiability: v.pipe(
                v.picklist([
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
                ]),
                v.description("The employees' nic liability"),
              ),
              OffPayrollWorker: v.pipe(
                v.boolean(),
                v.description("The employees' off payroll worker"),
              ),
              OnStrike: v.pipe(v.boolean(), v.description("The employees' on strike")),
              P45IssuedDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employees' p45 issued date"),
              ),
              PassportNumber: v.pipe(v.string(), v.description("The employees' passport number")),
              PaySchedule: v.pipe(
                v.partial(
                  v.object({
                    '@href': v.pipe(v.string(), v.description("The links' href")),
                    '@rel': v.pipe(v.string(), v.description("The links' target type")),
                    '@title': v.pipe(v.string(), v.description("The links' title")),
                  }),
                ),
                v.description("The employees' pay schedule"),
              ),
              PaymentMethod: v.pipe(
                v.picklist(['NotSet', 'Cash', 'Cheque', 'BACS', 'FasterPayments', 'Other']),
                v.description("The employees' payment method"),
              ),
              PaymentToANonIndividual: v.pipe(
                v.boolean(),
                v.description("The employees' payment to a non individual"),
              ),
              Region: v.pipe(
                v.picklist(['NotSet', 'England', 'Scotland', 'Wales']),
                v.description("The employees' region"),
              ),
              Revision: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The employees' revision"),
              ),
              RuleExclusions: v.pipe(
                v.picklist([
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
                ]),
                v.description("The employees' rule exclusions"),
              ),
              Seconded: v.pipe(
                v.picklist(['NotSet', 'Stay183DaysOrMore', 'StayLessThan183Days', 'InOutUk']),
                v.description("The employees' seconded"),
              ),
              StartDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employees' start date"),
              ),
              StarterDeclaration: v.pipe(
                v.picklist(['PreviouslyReported', 'A', 'B', 'C']),
                v.description("The employees' starter declaration"),
              ),
              Territory: v.pipe(
                v.literal('UnitedKingdom'),
                v.description("The employees' territory"),
              ),
              Title: v.pipe(v.string(), v.description("The employees' title")),
              VeteranPeriodStartDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employees' veteran period start date"),
              ),
              WorkingWeek: v.pipe(
                v.picklist([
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
                ]),
                v.description("The employees' working week"),
              ),
            }),
          ),
        ),
      }),
    )
    .output(EmployeeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeId: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdEmployeeEmployeeId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        Employee: v.optional(
          v.partial(
            v.object({
              AEAssessmentOverride: v.pipe(
                v.picklist([
                  'None',
                  'OptOut',
                  'OptIn',
                  'VoluntaryJoiner',
                  'ContractualPension',
                  'CeasedMembership',
                  'Leaver',
                  'Excluded',
                ]),
                v.description("The employees' a e assessment override"),
              ),
              AEAssessmentOverrideDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employees' a e assessment override date"),
              ),
              AEExclusionReasonCode: v.pipe(
                v.picklist([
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
                ]),
                v.description("The employees' a e exclusion reason code"),
              ),
              AEPostponementDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employees' a e postponement date"),
              ),
              Address: v.pipe(
                v.partial(
                  v.object({
                    Address1: v.pipe(v.string(), v.description("The addresss' line 1")),
                    Address2: v.pipe(v.string(), v.description("The addresss' line 2")),
                    Address3: v.pipe(v.string(), v.description("The addresss' line 3")),
                    Address4: v.pipe(v.string(), v.description("The addresss' line 4")),
                    Country: v.pipe(v.string(), v.description("The addresss' country")),
                    Postcode: v.pipe(v.string(), v.description("The addresss' postcode")),
                  }),
                ),
                v.description("The employees' address"),
              ),
              BankAccount: v.pipe(
                v.partial(
                  v.object({
                    AccountName: v.pipe(
                      v.string(),
                      v.description("The bank accounts' account name"),
                    ),
                    AccountNumber: v.pipe(
                      v.string(),
                      v.description("The bank accounts' account number"),
                    ),
                    BranchName: v.pipe(v.string(), v.description("The bank accounts' branch name")),
                    Reference: v.pipe(v.string(), v.description("The bank accounts' reference")),
                    SortCode: v.pipe(v.string(), v.description("The bank accounts' sort code")),
                  }),
                ),
                v.description("The employees' bank account"),
              ),
              Code: v.pipe(v.string(), v.description("The employees' code")),
              DateOfBirth: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employees' date of birth"),
              ),
              Deactivated: v.pipe(v.boolean(), v.description("The employees' deactivated")),
              DirectorshipAppointmentDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employees' directorship appointment date"),
              ),
              EEACitizen: v.pipe(v.boolean(), v.description("The employees' e e a citizen")),
              EPM6: v.pipe(v.boolean(), v.description("The employees' e p m6")),
              EffectiveDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employees' effective date"),
              ),
              EmployeePartner: v.pipe(
                v.partial(
                  v.object({
                    FirstName: v.pipe(
                      v.string(),
                      v.description("The employee partners' first name"),
                    ),
                    Initials: v.pipe(v.string(), v.description("The employee partners' initials")),
                    LastName: v.pipe(v.string(), v.description("The employee partners' last name")),
                    MiddleName: v.pipe(
                      v.string(),
                      v.description("The employee partners' middle name"),
                    ),
                    NiNumber: v.pipe(v.string(), v.description("The employee partners' ni number")),
                  }),
                ),
                v.description("The employees' employee partner"),
              ),
              FirstName: v.pipe(v.string(), v.description("The employees' the first name")),
              Gender: v.pipe(
                v.picklist(['Unknown', 'Male', 'Female']),
                v.description("The employees' gender"),
              ),
              HoursPerWeek: v.pipe(v.number(), v.description("The employees' hours per week")),
              Initials: v.pipe(v.string(), v.description("The employees' initials")),
              IrregularEmployment: v.pipe(
                v.boolean(),
                v.description("The employees' irregular employment"),
              ),
              IsAgencyWorker: v.pipe(v.boolean(), v.description("The employees' is agency worker")),
              LastName: v.pipe(v.string(), v.description("The employees' last name")),
              LeaverReason: v.pipe(
                v.picklist([
                  'Resigned',
                  'Dismissed',
                  'Redundant',
                  'Retired',
                  'Deceased',
                  'LegalCustody',
                  'Other',
                ]),
                v.description("The employees' leaver reason"),
              ),
              LeavingDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employees' leaving date"),
              ),
              MaritalStatus: v.pipe(
                v.picklist(['NotSet', 'Single', 'Married', 'Divorced', 'Widowed']),
                v.description("The employees' marital status"),
              ),
              MetaData: v.pipe(v.partial(v.object({})), v.description("The employees' meta data")),
              MiddleName: v.pipe(v.string(), v.description("The employees' middle name")),
              NextRevisionDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employees' next revision date"),
              ),
              NiNumber: v.pipe(v.string(), v.description("The employees' ni number")),
              NicLiability: v.pipe(
                v.picklist([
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
                ]),
                v.description("The employees' nic liability"),
              ),
              OffPayrollWorker: v.pipe(
                v.boolean(),
                v.description("The employees' off payroll worker"),
              ),
              OnStrike: v.pipe(v.boolean(), v.description("The employees' on strike")),
              P45IssuedDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employees' p45 issued date"),
              ),
              PassportNumber: v.pipe(v.string(), v.description("The employees' passport number")),
              PaySchedule: v.pipe(
                v.partial(
                  v.object({
                    '@href': v.pipe(v.string(), v.description("The links' href")),
                    '@rel': v.pipe(v.string(), v.description("The links' target type")),
                    '@title': v.pipe(v.string(), v.description("The links' title")),
                  }),
                ),
                v.description("The employees' pay schedule"),
              ),
              PaymentMethod: v.pipe(
                v.picklist(['NotSet', 'Cash', 'Cheque', 'BACS', 'FasterPayments', 'Other']),
                v.description("The employees' payment method"),
              ),
              PaymentToANonIndividual: v.pipe(
                v.boolean(),
                v.description("The employees' payment to a non individual"),
              ),
              Region: v.pipe(
                v.picklist(['NotSet', 'England', 'Scotland', 'Wales']),
                v.description("The employees' region"),
              ),
              Revision: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The employees' revision"),
              ),
              RuleExclusions: v.pipe(
                v.picklist([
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
                ]),
                v.description("The employees' rule exclusions"),
              ),
              Seconded: v.pipe(
                v.picklist(['NotSet', 'Stay183DaysOrMore', 'StayLessThan183Days', 'InOutUk']),
                v.description("The employees' seconded"),
              ),
              StartDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employees' start date"),
              ),
              StarterDeclaration: v.pipe(
                v.picklist(['PreviouslyReported', 'A', 'B', 'C']),
                v.description("The employees' starter declaration"),
              ),
              Territory: v.pipe(
                v.literal('UnitedKingdom'),
                v.description("The employees' territory"),
              ),
              Title: v.pipe(v.string(), v.description("The employees' title")),
              VeteranPeriodStartDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employees' veteran period start date"),
              ),
              WorkingWeek: v.pipe(
                v.picklist([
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
                ]),
                v.description("The employees' working week"),
              ),
            }),
          ),
        ),
      }),
    )
    .output(EmployeeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdAEAssessmentAEAssessmentId: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string(), AEAssessmentId: v.string() }))
    .output(AEAssessmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdEmployeeEmployeeIdAEAssessmentAEAssessmentId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        AEAssessmentId: v.string(),
        AEAssessment: v.optional(
          v.partial(
            v.object({
              Age: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The a e assessments' age"),
              ),
              AssessmentCode: v.pipe(
                v.picklist([
                  'Excluded',
                  'EligibleJobHolder',
                  'NonEligibleJobHolder',
                  'EntitledWorker',
                ]),
                v.description("The a e assessments' assessment code"),
              ),
              AssessmentDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The a e assessments' assessment date"),
              ),
              AssessmentEvent: v.pipe(
                v.picklist([
                  'NonEnrolmentEvent',
                  'AutomaticEnrolment',
                  'OptIn',
                  'VoluntaryJoiner',
                  'ContractualEnrolment',
                ]),
                v.description("The a e assessments' assessment event"),
              ),
              AssessmentOverride: v.pipe(
                v.picklist([
                  'None',
                  'OptOut',
                  'OptIn',
                  'VoluntaryJoiner',
                  'ContractualPension',
                  'CeasedMembership',
                  'Leaver',
                  'Excluded',
                ]),
                v.description("The a e assessments' assessment override"),
              ),
              AssessmentResult: v.pipe(
                v.picklist(['Inconclusive', 'NoChange', 'Enrol', 'Exit']),
                v.description("The a e assessments' assessment result"),
              ),
              IsMemberOfAlternativePensionScheme: v.pipe(
                v.boolean(),
                v.description("The a e assessments' is member of alternative pension scheme"),
              ),
              OptOutWindowEndDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The a e assessments' opt out window end date"),
              ),
              QualifyingEarnings: v.pipe(
                v.number(),
                v.description("The a e assessments' qualifying earnings"),
              ),
              ReenrolmentDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The a e assessments' reenrolment date"),
              ),
              StatePensionAge: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The a e assessments' state pension age"),
              ),
              StatePensionDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The a e assessments' state pension date"),
              ),
              TaxPeriod: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The a e assessments' tax period"),
              ),
              TaxYear: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The a e assessments' tax year"),
              ),
            }),
          ),
        ),
      }),
    )
    .output(AEAssessmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdAEAssessmentAEAssessmentId: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string(), AEAssessmentId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdAEAssessments: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdEmployeeEmployeeIdAEAssessments: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        AEAssessment: v.optional(
          v.partial(
            v.object({
              Age: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The a e assessments' age"),
              ),
              AssessmentCode: v.pipe(
                v.picklist([
                  'Excluded',
                  'EligibleJobHolder',
                  'NonEligibleJobHolder',
                  'EntitledWorker',
                ]),
                v.description("The a e assessments' assessment code"),
              ),
              AssessmentDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The a e assessments' assessment date"),
              ),
              AssessmentEvent: v.pipe(
                v.picklist([
                  'NonEnrolmentEvent',
                  'AutomaticEnrolment',
                  'OptIn',
                  'VoluntaryJoiner',
                  'ContractualEnrolment',
                ]),
                v.description("The a e assessments' assessment event"),
              ),
              AssessmentOverride: v.pipe(
                v.picklist([
                  'None',
                  'OptOut',
                  'OptIn',
                  'VoluntaryJoiner',
                  'ContractualPension',
                  'CeasedMembership',
                  'Leaver',
                  'Excluded',
                ]),
                v.description("The a e assessments' assessment override"),
              ),
              AssessmentResult: v.pipe(
                v.picklist(['Inconclusive', 'NoChange', 'Enrol', 'Exit']),
                v.description("The a e assessments' assessment result"),
              ),
              IsMemberOfAlternativePensionScheme: v.pipe(
                v.boolean(),
                v.description("The a e assessments' is member of alternative pension scheme"),
              ),
              OptOutWindowEndDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The a e assessments' opt out window end date"),
              ),
              QualifyingEarnings: v.pipe(
                v.number(),
                v.description("The a e assessments' qualifying earnings"),
              ),
              ReenrolmentDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The a e assessments' reenrolment date"),
              ),
              StatePensionAge: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The a e assessments' state pension age"),
              ),
              StatePensionDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The a e assessments' state pension date"),
              ),
              TaxPeriod: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The a e assessments' tax period"),
              ),
              TaxYear: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The a e assessments' tax year"),
              ),
            }),
          ),
        ),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdCommentaries: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdCommentaryCommentaryId: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string(), CommentaryId: v.string() }))
    .output(CommentarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdJournalLines: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionId: t.procedure
    .input(
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), PayInstructionId: v.string() }),
    )
    .output(PayInstructionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        PayInstructionId: v.string(),
        PayInstruction: v.optional(
          v.partial(
            v.object({
              Description: v.pipe(v.string(), v.description("The pay instructions' description")),
              EndDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The pay instructions' end date"),
              ),
              PayLineTag: v.pipe(v.string(), v.description("The pay instructions' pay line tag")),
              StartDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The pay instructions' start date"),
              ),
            }),
          ),
        ),
      }),
    )
    .output(PayInstructionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionId: t.procedure
    .input(
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), PayInstructionId: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        PayInstructionId: v.string(),
        PayInstruction: v.optional(
          v.partial(
            v.object({
              Description: v.pipe(v.string(), v.description("The pay instructions' description")),
              EndDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The pay instructions' end date"),
              ),
              PayLineTag: v.pipe(v.string(), v.description("The pay instructions' pay line tag")),
              StartDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The pay instructions' start date"),
              ),
            }),
          ),
        ),
      }),
    )
    .output(PayInstructionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagTagId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        PayInstructionId: v.string(),
        TagId: v.string(),
      }),
    )
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagTagId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        PayInstructionId: v.string(),
        TagId: v.string(),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagTagId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        PayInstructionId: v.string(),
        TagId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTags: t.procedure
    .input(
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), PayInstructionId: v.string() }),
    )
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructions: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdEmployeeEmployeeIdPayInstructions: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        PayInstruction: v.optional(
          v.partial(
            v.object({
              Description: v.pipe(v.string(), v.description("The pay instructions' description")),
              EndDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The pay instructions' end date"),
              ),
              PayLineTag: v.pipe(v.string(), v.description("The pay instructions' pay line tag")),
              StartDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The pay instructions' start date"),
              ),
            }),
          ),
        ),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructionsTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string(), TagId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructionsTags: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineId: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string(), PayLineId: v.string() }))
    .output(PayLineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagTagId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        PayLineId: v.string(),
        TagId: v.string(),
      }),
    )
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagTagId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        PayLineId: v.string(),
        TagId: v.string(),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagTagId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        PayLineId: v.string(),
        TagId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTags: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string(), PayLineId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayLines: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayLinesTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string(), TagId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayLinesTags: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayRuns: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdRevisionRevisionNumber: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string(), RevisionNumber: v.string() }))
    .output(EmployeeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdRevisionRevisionNumber: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string(), RevisionNumber: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdRevisionRevisionNumberSummary: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string(), RevisionNumber: v.string() }))
    .output(EmployeeSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdRevisions: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdRevisionsSummary: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdSecretSecretId: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string(), SecretId: v.string() }))
    .output(EmployeeSecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdEmployeeEmployeeIdSecretSecretId: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string(), SecretId: v.string() }))
    .output(EmployeeSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdSecretSecretId: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string(), SecretId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdSecrets: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdEmployeeEmployeeIdSecrets: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() }))
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdSummary: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() }))
    .output(EmployeeSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string(), TagId: v.string() }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdEmployeeEmployeeIdTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string(), TagId: v.string() }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string(), TagId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdTagTagIdEffectiveDate: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        TagId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdTags: t.procedure
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdTagsEffectiveDate: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdEffectiveDate: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(EmployeeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdEffectiveDate: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdEffectiveDateSummary: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(EmployeeSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployees: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdEmployees: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        Employee: v.optional(
          v.partial(
            v.object({
              AEAssessmentOverride: v.pipe(
                v.picklist([
                  'None',
                  'OptOut',
                  'OptIn',
                  'VoluntaryJoiner',
                  'ContractualPension',
                  'CeasedMembership',
                  'Leaver',
                  'Excluded',
                ]),
                v.description("The employees' a e assessment override"),
              ),
              AEAssessmentOverrideDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employees' a e assessment override date"),
              ),
              AEExclusionReasonCode: v.pipe(
                v.picklist([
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
                ]),
                v.description("The employees' a e exclusion reason code"),
              ),
              AEPostponementDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employees' a e postponement date"),
              ),
              Address: v.pipe(
                v.partial(
                  v.object({
                    Address1: v.pipe(v.string(), v.description("The addresss' line 1")),
                    Address2: v.pipe(v.string(), v.description("The addresss' line 2")),
                    Address3: v.pipe(v.string(), v.description("The addresss' line 3")),
                    Address4: v.pipe(v.string(), v.description("The addresss' line 4")),
                    Country: v.pipe(v.string(), v.description("The addresss' country")),
                    Postcode: v.pipe(v.string(), v.description("The addresss' postcode")),
                  }),
                ),
                v.description("The employees' address"),
              ),
              BankAccount: v.pipe(
                v.partial(
                  v.object({
                    AccountName: v.pipe(
                      v.string(),
                      v.description("The bank accounts' account name"),
                    ),
                    AccountNumber: v.pipe(
                      v.string(),
                      v.description("The bank accounts' account number"),
                    ),
                    BranchName: v.pipe(v.string(), v.description("The bank accounts' branch name")),
                    Reference: v.pipe(v.string(), v.description("The bank accounts' reference")),
                    SortCode: v.pipe(v.string(), v.description("The bank accounts' sort code")),
                  }),
                ),
                v.description("The employees' bank account"),
              ),
              Code: v.pipe(v.string(), v.description("The employees' code")),
              DateOfBirth: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employees' date of birth"),
              ),
              Deactivated: v.pipe(v.boolean(), v.description("The employees' deactivated")),
              DirectorshipAppointmentDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employees' directorship appointment date"),
              ),
              EEACitizen: v.pipe(v.boolean(), v.description("The employees' e e a citizen")),
              EPM6: v.pipe(v.boolean(), v.description("The employees' e p m6")),
              EffectiveDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employees' effective date"),
              ),
              EmployeePartner: v.pipe(
                v.partial(
                  v.object({
                    FirstName: v.pipe(
                      v.string(),
                      v.description("The employee partners' first name"),
                    ),
                    Initials: v.pipe(v.string(), v.description("The employee partners' initials")),
                    LastName: v.pipe(v.string(), v.description("The employee partners' last name")),
                    MiddleName: v.pipe(
                      v.string(),
                      v.description("The employee partners' middle name"),
                    ),
                    NiNumber: v.pipe(v.string(), v.description("The employee partners' ni number")),
                  }),
                ),
                v.description("The employees' employee partner"),
              ),
              FirstName: v.pipe(v.string(), v.description("The employees' the first name")),
              Gender: v.pipe(
                v.picklist(['Unknown', 'Male', 'Female']),
                v.description("The employees' gender"),
              ),
              HoursPerWeek: v.pipe(v.number(), v.description("The employees' hours per week")),
              Initials: v.pipe(v.string(), v.description("The employees' initials")),
              IrregularEmployment: v.pipe(
                v.boolean(),
                v.description("The employees' irregular employment"),
              ),
              IsAgencyWorker: v.pipe(v.boolean(), v.description("The employees' is agency worker")),
              LastName: v.pipe(v.string(), v.description("The employees' last name")),
              LeaverReason: v.pipe(
                v.picklist([
                  'Resigned',
                  'Dismissed',
                  'Redundant',
                  'Retired',
                  'Deceased',
                  'LegalCustody',
                  'Other',
                ]),
                v.description("The employees' leaver reason"),
              ),
              LeavingDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employees' leaving date"),
              ),
              MaritalStatus: v.pipe(
                v.picklist(['NotSet', 'Single', 'Married', 'Divorced', 'Widowed']),
                v.description("The employees' marital status"),
              ),
              MetaData: v.pipe(v.partial(v.object({})), v.description("The employees' meta data")),
              MiddleName: v.pipe(v.string(), v.description("The employees' middle name")),
              NextRevisionDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employees' next revision date"),
              ),
              NiNumber: v.pipe(v.string(), v.description("The employees' ni number")),
              NicLiability: v.pipe(
                v.picklist([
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
                ]),
                v.description("The employees' nic liability"),
              ),
              OffPayrollWorker: v.pipe(
                v.boolean(),
                v.description("The employees' off payroll worker"),
              ),
              OnStrike: v.pipe(v.boolean(), v.description("The employees' on strike")),
              P45IssuedDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employees' p45 issued date"),
              ),
              PassportNumber: v.pipe(v.string(), v.description("The employees' passport number")),
              PaySchedule: v.pipe(
                v.partial(
                  v.object({
                    '@href': v.pipe(v.string(), v.description("The links' href")),
                    '@rel': v.pipe(v.string(), v.description("The links' target type")),
                    '@title': v.pipe(v.string(), v.description("The links' title")),
                  }),
                ),
                v.description("The employees' pay schedule"),
              ),
              PaymentMethod: v.pipe(
                v.picklist(['NotSet', 'Cash', 'Cheque', 'BACS', 'FasterPayments', 'Other']),
                v.description("The employees' payment method"),
              ),
              PaymentToANonIndividual: v.pipe(
                v.boolean(),
                v.description("The employees' payment to a non individual"),
              ),
              Region: v.pipe(
                v.picklist(['NotSet', 'England', 'Scotland', 'Wales']),
                v.description("The employees' region"),
              ),
              Revision: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The employees' revision"),
              ),
              RuleExclusions: v.pipe(
                v.picklist([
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
                ]),
                v.description("The employees' rule exclusions"),
              ),
              Seconded: v.pipe(
                v.picklist(['NotSet', 'Stay183DaysOrMore', 'StayLessThan183Days', 'InOutUk']),
                v.description("The employees' seconded"),
              ),
              StartDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employees' start date"),
              ),
              StarterDeclaration: v.pipe(
                v.picklist(['PreviouslyReported', 'A', 'B', 'C']),
                v.description("The employees' starter declaration"),
              ),
              Territory: v.pipe(
                v.literal('UnitedKingdom'),
                v.description("The employees' territory"),
              ),
              Title: v.pipe(v.string(), v.description("The employees' title")),
              VeteranPeriodStartDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The employees' veteran period start date"),
              ),
              WorkingWeek: v.pipe(
                v.picklist([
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
                ]),
                v.description("The employees' working week"),
              ),
            }),
          ),
        ),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeesSummary: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeesTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), TagId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeesTags: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeesEffectiveDate: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeesEffectiveDateSummary: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeId: t.procedure
    .input(v.object({ EmployerId: v.string(), HolidaySchemeId: v.string() }))
    .output(HolidaySchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdHolidaySchemeHolidaySchemeId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        HolidaySchemeId: v.string(),
        HolidayScheme: v.optional(
          v.partial(
            v.object({
              AccrualPayCodes: v.pipe(
                v.partial(v.object({ PayCode: v.array(v.string()) })),
                v.description("The holiday schemes' accrual pay codes"),
              ),
              AllowExceedAnnualEntitlement: v.pipe(
                v.boolean(),
                v.description("The holiday schemes' allow exceed annual entitlement"),
              ),
              AllowNegativeBalance: v.pipe(
                v.boolean(),
                v.description("The holiday schemes' allow negative balance"),
              ),
              AnnualEntitlementWeeks: v.pipe(
                v.number(),
                v.description("The holiday schemes' annual entitlement weeks"),
              ),
              BankHolidayInclusive: v.pipe(
                v.boolean(),
                v.description("The holiday schemes' bank holiday inclusive"),
              ),
              Code: v.pipe(v.string(), v.description("The holiday schemes' code")),
              EffectiveDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The holiday schemes' effective date"),
              ),
              MaxCarryOverDays: v.pipe(
                v.number(),
                v.description("The holiday schemes' max carry over days"),
              ),
              NextRevisionDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The holiday schemes' next revision date"),
              ),
              OffsetPayment: v.pipe(
                v.boolean(),
                v.description("The holiday schemes' offset payment"),
              ),
              Revision: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The holiday schemes' revision"),
              ),
              SchemeCeasedDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The holiday schemes' scheme ceased date"),
              ),
              SchemeKey: v.pipe(v.string(), v.description("The holiday schemes' scheme key")),
              SchemeName: v.pipe(v.string(), v.description("The holiday schemes' scheme name")),
              YearStartDay: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The holiday schemes' year start day"),
              ),
              YearStartMonth: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The holiday schemes' year start month"),
              ),
            }),
          ),
        ),
      }),
    )
    .output(HolidaySchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdHolidaySchemeHolidaySchemeId: t.procedure
    .input(v.object({ EmployerId: v.string(), HolidaySchemeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdHolidaySchemeHolidaySchemeId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        HolidaySchemeId: v.string(),
        HolidayScheme: v.optional(
          v.partial(
            v.object({
              AccrualPayCodes: v.pipe(
                v.partial(v.object({ PayCode: v.array(v.string()) })),
                v.description("The holiday schemes' accrual pay codes"),
              ),
              AllowExceedAnnualEntitlement: v.pipe(
                v.boolean(),
                v.description("The holiday schemes' allow exceed annual entitlement"),
              ),
              AllowNegativeBalance: v.pipe(
                v.boolean(),
                v.description("The holiday schemes' allow negative balance"),
              ),
              AnnualEntitlementWeeks: v.pipe(
                v.number(),
                v.description("The holiday schemes' annual entitlement weeks"),
              ),
              BankHolidayInclusive: v.pipe(
                v.boolean(),
                v.description("The holiday schemes' bank holiday inclusive"),
              ),
              Code: v.pipe(v.string(), v.description("The holiday schemes' code")),
              EffectiveDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The holiday schemes' effective date"),
              ),
              MaxCarryOverDays: v.pipe(
                v.number(),
                v.description("The holiday schemes' max carry over days"),
              ),
              NextRevisionDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The holiday schemes' next revision date"),
              ),
              OffsetPayment: v.pipe(
                v.boolean(),
                v.description("The holiday schemes' offset payment"),
              ),
              Revision: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The holiday schemes' revision"),
              ),
              SchemeCeasedDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The holiday schemes' scheme ceased date"),
              ),
              SchemeKey: v.pipe(v.string(), v.description("The holiday schemes' scheme key")),
              SchemeName: v.pipe(v.string(), v.description("The holiday schemes' scheme name")),
              YearStartDay: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The holiday schemes' year start day"),
              ),
              YearStartMonth: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The holiday schemes' year start month"),
              ),
            }),
          ),
        ),
      }),
    )
    .output(HolidaySchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdRevisionRevisionNumber: t.procedure
    .input(
      v.object({ EmployerId: v.string(), HolidaySchemeId: v.string(), RevisionNumber: v.string() }),
    )
    .output(HolidaySchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdRevisionRevisionNumber: t.procedure
    .input(
      v.object({ EmployerId: v.string(), HolidaySchemeId: v.string(), RevisionNumber: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdRevisions: t.procedure
    .input(v.object({ EmployerId: v.string(), HolidaySchemeId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), HolidaySchemeId: v.string(), TagId: v.string() }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), HolidaySchemeId: v.string(), TagId: v.string() }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), HolidaySchemeId: v.string(), TagId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagIdEffectiveDate: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        HolidaySchemeId: v.string(),
        TagId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTags: t.procedure
    .input(v.object({ EmployerId: v.string(), HolidaySchemeId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagsEffectiveDate: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        HolidaySchemeId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdEffectiveDate: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        HolidaySchemeId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(HolidaySchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdEffectiveDate: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        HolidaySchemeId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemes: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdHolidaySchemes: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        HolidayScheme: v.optional(
          v.partial(
            v.object({
              AccrualPayCodes: v.pipe(
                v.partial(v.object({ PayCode: v.array(v.string()) })),
                v.description("The holiday schemes' accrual pay codes"),
              ),
              AllowExceedAnnualEntitlement: v.pipe(
                v.boolean(),
                v.description("The holiday schemes' allow exceed annual entitlement"),
              ),
              AllowNegativeBalance: v.pipe(
                v.boolean(),
                v.description("The holiday schemes' allow negative balance"),
              ),
              AnnualEntitlementWeeks: v.pipe(
                v.number(),
                v.description("The holiday schemes' annual entitlement weeks"),
              ),
              BankHolidayInclusive: v.pipe(
                v.boolean(),
                v.description("The holiday schemes' bank holiday inclusive"),
              ),
              Code: v.pipe(v.string(), v.description("The holiday schemes' code")),
              EffectiveDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The holiday schemes' effective date"),
              ),
              MaxCarryOverDays: v.pipe(
                v.number(),
                v.description("The holiday schemes' max carry over days"),
              ),
              NextRevisionDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The holiday schemes' next revision date"),
              ),
              OffsetPayment: v.pipe(
                v.boolean(),
                v.description("The holiday schemes' offset payment"),
              ),
              Revision: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The holiday schemes' revision"),
              ),
              SchemeCeasedDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The holiday schemes' scheme ceased date"),
              ),
              SchemeKey: v.pipe(v.string(), v.description("The holiday schemes' scheme key")),
              SchemeName: v.pipe(v.string(), v.description("The holiday schemes' scheme name")),
              YearStartDay: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The holiday schemes' year start day"),
              ),
              YearStartMonth: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The holiday schemes' year start month"),
              ),
            }),
          ),
        ),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemesTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), TagId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemesTags: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemesEffectiveDate: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalInstructionJournalInstructionId: t.procedure
    .input(v.object({ EmployerId: v.string(), JournalInstructionId: v.string() }))
    .output(JournalInstructionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdJournalInstructionJournalInstructionId: t.procedure
    .input(v.object({ EmployerId: v.string(), JournalInstructionId: v.string() }))
    .output(JournalInstructionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdJournalInstructionJournalInstructionId: t.procedure
    .input(v.object({ EmployerId: v.string(), JournalInstructionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalInstructions: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdJournalInstructions: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalLineJournalLineId: t.procedure
    .input(v.object({ EmployerId: v.string(), JournalLineId: v.string() }))
    .output(JournalLineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalLineJournalLineIdTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), JournalLineId: v.string(), TagId: v.string() }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdJournalLineJournalLineIdTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), JournalLineId: v.string(), TagId: v.string() }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdJournalLineJournalLineIdTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), JournalLineId: v.string(), TagId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalLineJournalLineIdTags: t.procedure
    .input(v.object({ EmployerId: v.string(), JournalLineId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalLines: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalLinesTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), TagId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalLinesTags: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdNominalCodeNominalCodeId: t.procedure
    .input(v.object({ EmployerId: v.string(), NominalCodeId: v.string() }))
    .output(NominalCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdNominalCodeNominalCodeId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        NominalCodeId: v.string(),
        NominalCode: v.optional(
          v.partial(
            v.object({
              Description: v.pipe(v.string(), v.description("The nominal codes' description")),
              Key: v.pipe(v.string(), v.description("The nominal codes' key")),
            }),
          ),
        ),
      }),
    )
    .output(NominalCodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdNominalCodeNominalCodeId: t.procedure
    .input(v.object({ EmployerId: v.string(), NominalCodeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdNominalCodeNominalCodeIdPayCodes: t.procedure
    .input(v.object({ EmployerId: v.string(), NominalCodeId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdNominalCodes: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdNominalCodes: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        NominalCode: v.optional(
          v.partial(
            v.object({
              Description: v.pipe(v.string(), v.description("The nominal codes' description")),
              Key: v.pipe(v.string(), v.description("The nominal codes' key")),
            }),
          ),
        ),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodePayCodeId: t.procedure
    .input(v.object({ EmployerId: v.string(), PayCodeId: v.string() }))
    .output(PayCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdPayCodePayCodeId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        PayCodeId: v.string(),
        PayCode: v.optional(
          v.partial(
            v.object({
              Benefit: v.pipe(v.boolean(), v.description("The pay codes' benefit")),
              Code: v.pipe(v.string(), v.description("The pay codes' code")),
              Description: v.pipe(v.string(), v.description("The pay codes' description")),
              EffectiveDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The pay codes' effective date"),
              ),
              MetaData: v.pipe(v.partial(v.object({})), v.description("The pay codes' meta data")),
              NextRevisionDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The pay codes' next revision date"),
              ),
              Niable: v.pipe(v.boolean(), v.description("The pay codes' niable")),
              NominalCode: v.pipe(
                v.partial(
                  v.object({
                    '@href': v.pipe(v.string(), v.description("The links' href")),
                    '@rel': v.pipe(v.string(), v.description("The links' target type")),
                    '@title': v.pipe(v.string(), v.description("The links' title")),
                  }),
                ),
                v.description("The pay codes' nominal code"),
              ),
              NonArrestable: v.pipe(v.boolean(), v.description("The pay codes' non arrestable")),
              Notional: v.pipe(v.boolean(), v.description("The pay codes' notional")),
              Readonly: v.pipe(v.boolean(), v.description("The pay codes' readonly")),
              Region: v.pipe(
                v.picklist(['NotSet', 'England', 'Scotland', 'Wales']),
                v.description("The pay codes' region"),
              ),
              Revision: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The pay codes' revision"),
              ),
              Taxable: v.pipe(v.boolean(), v.description("The pay codes' taxable")),
              Territory: v.pipe(
                v.literal('UnitedKingdom'),
                v.description("The pay codes' territory"),
              ),
              Type: v.pipe(
                v.picklist(['NotSet', 'Payment', 'Deduction']),
                v.description("The pay codes' type"),
              ),
            }),
          ),
        ),
      }),
    )
    .output(PayCodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPayCodePayCodeId: t.procedure
    .input(v.object({ EmployerId: v.string(), PayCodeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdPayCodePayCodeId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        PayCodeId: v.string(),
        PayCode: v.optional(
          v.partial(
            v.object({
              Benefit: v.pipe(v.boolean(), v.description("The pay codes' benefit")),
              Code: v.pipe(v.string(), v.description("The pay codes' code")),
              Description: v.pipe(v.string(), v.description("The pay codes' description")),
              EffectiveDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The pay codes' effective date"),
              ),
              MetaData: v.pipe(v.partial(v.object({})), v.description("The pay codes' meta data")),
              NextRevisionDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The pay codes' next revision date"),
              ),
              Niable: v.pipe(v.boolean(), v.description("The pay codes' niable")),
              NominalCode: v.pipe(
                v.partial(
                  v.object({
                    '@href': v.pipe(v.string(), v.description("The links' href")),
                    '@rel': v.pipe(v.string(), v.description("The links' target type")),
                    '@title': v.pipe(v.string(), v.description("The links' title")),
                  }),
                ),
                v.description("The pay codes' nominal code"),
              ),
              NonArrestable: v.pipe(v.boolean(), v.description("The pay codes' non arrestable")),
              Notional: v.pipe(v.boolean(), v.description("The pay codes' notional")),
              Readonly: v.pipe(v.boolean(), v.description("The pay codes' readonly")),
              Region: v.pipe(
                v.picklist(['NotSet', 'England', 'Scotland', 'Wales']),
                v.description("The pay codes' region"),
              ),
              Revision: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The pay codes' revision"),
              ),
              Taxable: v.pipe(v.boolean(), v.description("The pay codes' taxable")),
              Territory: v.pipe(
                v.literal('UnitedKingdom'),
                v.description("The pay codes' territory"),
              ),
              Type: v.pipe(
                v.picklist(['NotSet', 'Payment', 'Deduction']),
                v.description("The pay codes' type"),
              ),
            }),
          ),
        ),
      }),
    )
    .output(PayCodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodePayCodeIdRevisionRevisionNumber: t.procedure
    .input(v.object({ EmployerId: v.string(), PayCodeId: v.string(), RevisionNumber: v.string() }))
    .output(PayCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPayCodePayCodeIdRevisionRevisionNumber: t.procedure
    .input(v.object({ EmployerId: v.string(), PayCodeId: v.string(), RevisionNumber: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodePayCodeIdRevisions: t.procedure
    .input(v.object({ EmployerId: v.string(), PayCodeId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodePayCodeIdTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), PayCodeId: v.string(), TagId: v.string() }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdPayCodePayCodeIdTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), PayCodeId: v.string(), TagId: v.string() }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPayCodePayCodeIdTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), PayCodeId: v.string(), TagId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodePayCodeIdTags: t.procedure
    .input(v.object({ EmployerId: v.string(), PayCodeId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodePayCodeIdEffectiveDate: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        PayCodeId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(PayCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPayCodePayCodeIdEffectiveDate: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        PayCodeId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodes: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdPayCodes: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        PayCode: v.optional(
          v.partial(
            v.object({
              Benefit: v.pipe(v.boolean(), v.description("The pay codes' benefit")),
              Code: v.pipe(v.string(), v.description("The pay codes' code")),
              Description: v.pipe(v.string(), v.description("The pay codes' description")),
              EffectiveDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The pay codes' effective date"),
              ),
              MetaData: v.pipe(v.partial(v.object({})), v.description("The pay codes' meta data")),
              NextRevisionDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The pay codes' next revision date"),
              ),
              Niable: v.pipe(v.boolean(), v.description("The pay codes' niable")),
              NominalCode: v.pipe(
                v.partial(
                  v.object({
                    '@href': v.pipe(v.string(), v.description("The links' href")),
                    '@rel': v.pipe(v.string(), v.description("The links' target type")),
                    '@title': v.pipe(v.string(), v.description("The links' title")),
                  }),
                ),
                v.description("The pay codes' nominal code"),
              ),
              NonArrestable: v.pipe(v.boolean(), v.description("The pay codes' non arrestable")),
              Notional: v.pipe(v.boolean(), v.description("The pay codes' notional")),
              Readonly: v.pipe(v.boolean(), v.description("The pay codes' readonly")),
              Region: v.pipe(
                v.picklist(['NotSet', 'England', 'Scotland', 'Wales']),
                v.description("The pay codes' region"),
              ),
              Revision: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The pay codes' revision"),
              ),
              Taxable: v.pipe(v.boolean(), v.description("The pay codes' taxable")),
              Territory: v.pipe(
                v.literal('UnitedKingdom'),
                v.description("The pay codes' territory"),
              ),
              Type: v.pipe(
                v.picklist(['NotSet', 'Payment', 'Deduction']),
                v.description("The pay codes' type"),
              ),
            }),
          ),
        ),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodesTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), TagId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodesTags: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodesEffectiveDate: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleId: t.procedure
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string() }))
    .output(PayScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdPaySchedulePayScheduleId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        PayScheduleId: v.string(),
        PaySchedule: v.optional(
          v.partial(
            v.object({
              MetaData: v.pipe(
                v.partial(v.object({})),
                v.description("The pay schedules' meta data"),
              ),
              Name: v.pipe(v.string(), v.description("The pay schedules' name")),
              PayFrequency: v.pipe(
                v.picklist(['Weekly', 'Monthly', 'TwoWeekly', 'FourWeekly', 'Yearly']),
                v.description("The pay schedules' pay frequency"),
              ),
            }),
          ),
        ),
      }),
    )
    .output(PayScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPaySchedulePayScheduleId: t.procedure
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdEmployees: t.procedure
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdEmployeesEffectiveDate: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        PayScheduleId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunId: t.procedure
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }))
    .output(PayRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunId: t.procedure
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdAEAssessments: t.procedure
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdCommentaries: t.procedure
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdEmployeeEmployeeId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        PayScheduleId: v.string(),
        PayRunId: v.string(),
        EmployeeId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdEmployeeEmployeeIdCommentary:
    t.procedure
      .input(
        v.object({
          EmployerId: v.string(),
          PayScheduleId: v.string(),
          PayRunId: v.string(),
          EmployeeId: v.string(),
        }),
      )
      .output(CommentarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdEmployees: t.procedure
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdJournalLines: t.procedure
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdPayLines: t.procedure
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdReportLines: t.procedure
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagTagId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        PayScheduleId: v.string(),
        PayRunId: v.string(),
        TagId: v.string(),
      }),
    )
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagTagId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        PayScheduleId: v.string(),
        PayRunId: v.string(),
        TagId: v.string(),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagTagId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        PayScheduleId: v.string(),
        PayRunId: v.string(),
        TagId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTags: t.procedure
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRuns: t.procedure
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunsTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string(), TagId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunsTags: t.procedure
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string(), TagId: v.string() }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdPaySchedulePayScheduleIdTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string(), TagId: v.string() }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPaySchedulePayScheduleIdTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string(), TagId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdTags: t.procedure
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedules: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdPaySchedules: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        PaySchedule: v.optional(
          v.partial(
            v.object({
              MetaData: v.pipe(
                v.partial(v.object({})),
                v.description("The pay schedules' meta data"),
              ),
              Name: v.pipe(v.string(), v.description("The pay schedules' name")),
              PayFrequency: v.pipe(
                v.picklist(['Weekly', 'Monthly', 'TwoWeekly', 'FourWeekly', 'Yearly']),
                v.description("The pay schedules' pay frequency"),
              ),
            }),
          ),
        ),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulesTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), TagId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulesTags: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPensionPensionId: t.procedure
    .input(v.object({ EmployerId: v.string(), PensionId: v.string() }))
    .output(PensionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdPensionPensionId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        PensionId: v.string(),
        Pension: v.optional(
          v.partial(
            v.object({
              AECompatible: v.pipe(v.boolean(), v.description("The pensions' a e compatible")),
              Certification: v.pipe(
                v.picklist(['NotSet', 'Set1', 'Set2', 'Set3']),
                v.description("The pensions' certification"),
              ),
              Code: v.pipe(v.string(), v.description("The pensions' code")),
              ContributionDeductionDay: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The pensions' contribution deduction day"),
              ),
              EffectiveDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The pensions' effective date"),
              ),
              EmployeeContributionCash: v.pipe(
                v.number(),
                v.description("The pensions' employee contribution cash"),
              ),
              EmployeeContributionPercent: v.pipe(
                v.number(),
                v.description("The pensions' employee contribution percent"),
              ),
              EmployerContributionCash: v.pipe(
                v.number(),
                v.description("The pensions' employer contribution cash"),
              ),
              EmployerContributionPercent: v.pipe(
                v.number(),
                v.description("The pensions' employer contribution percent"),
              ),
              EmployerNiSaving: v.pipe(
                v.boolean(),
                v.description("The pensions' employer ni saving"),
              ),
              EmployerNiSavingPercentage: v.pipe(
                v.number(),
                v.description("The pensions' employer ni saving percentage"),
              ),
              Group: v.pipe(v.string(), v.description("The pensions' group")),
              LowerThreshold: v.pipe(v.number(), v.description("The pensions' lower threshold")),
              MetaData: v.pipe(v.partial(v.object({})), v.description("The pensions' meta data")),
              NextRevisionDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The pensions' next revision date"),
              ),
              PensionablePayCodes: v.pipe(
                v.partial(v.object({ PayCode: v.array(v.string()) })),
                v.description("The pensions' pensionable pay codes"),
              ),
              ProRataMethod: v.pipe(
                v.picklist([
                  'NotSet',
                  'Annual260Days',
                  'Annual365Days',
                  'AnnualQualifyingDays',
                  'DaysPerCalendarMonth',
                  'DaysPerTaxPeriod',
                  'WorkingDaysPerCalendarMonth',
                  'WeekDaysPerCalendarMonth',
                ]),
                v.description("The pensions' pro rata method"),
              ),
              ProviderEmployerRef: v.pipe(
                v.string(),
                v.description("The pensions' provider employer ref"),
              ),
              ProviderName: v.pipe(v.string(), v.description("The pensions' provider name")),
              QualifyingPayCodes: v.pipe(
                v.partial(v.object({ PayCode: v.array(v.string()) })),
                v.description("The pensions' qualifying pay codes"),
              ),
              RasRoundingOverride: v.pipe(
                v.picklist([
                  'NotSet',
                  'PennyUp',
                  'PennyDown',
                  'Bankers',
                  'FiveUp',
                  'FiveDown',
                  'Floor',
                  'Ceiling',
                ]),
                v.description("The pensions' ras rounding override"),
              ),
              Revision: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The pensions' revision"),
              ),
              RoundingOption: v.pipe(
                v.picklist([
                  'NotSet',
                  'PennyUp',
                  'PennyDown',
                  'Bankers',
                  'FiveUp',
                  'FiveDown',
                  'Floor',
                  'Ceiling',
                ]),
                v.description("The pensions' rounding option"),
              ),
              SalarySacrifice: v.pipe(v.boolean(), v.description("The pensions' salary sacrifice")),
              SchemeName: v.pipe(v.string(), v.description("The pensions' scheme name")),
              SubGroup: v.pipe(v.string(), v.description("The pensions' sub group")),
              TaxationMethod: v.pipe(
                v.picklist(['NotSet', 'NetBased', 'ReliefAtSource', 'TaxReliefExcluded']),
                v.description("The pensions' taxation method"),
              ),
              UpperThreshold: v.pipe(v.number(), v.description("The pensions' upper threshold")),
              UseAEThresholds: v.pipe(
                v.boolean(),
                v.description("The pensions' use a e thresholds"),
              ),
            }),
          ),
        ),
      }),
    )
    .output(PensionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPensionPensionId: t.procedure
    .input(v.object({ EmployerId: v.string(), PensionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdPensionPensionId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        PensionId: v.string(),
        Pension: v.optional(
          v.partial(
            v.object({
              AECompatible: v.pipe(v.boolean(), v.description("The pensions' a e compatible")),
              Certification: v.pipe(
                v.picklist(['NotSet', 'Set1', 'Set2', 'Set3']),
                v.description("The pensions' certification"),
              ),
              Code: v.pipe(v.string(), v.description("The pensions' code")),
              ContributionDeductionDay: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The pensions' contribution deduction day"),
              ),
              EffectiveDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The pensions' effective date"),
              ),
              EmployeeContributionCash: v.pipe(
                v.number(),
                v.description("The pensions' employee contribution cash"),
              ),
              EmployeeContributionPercent: v.pipe(
                v.number(),
                v.description("The pensions' employee contribution percent"),
              ),
              EmployerContributionCash: v.pipe(
                v.number(),
                v.description("The pensions' employer contribution cash"),
              ),
              EmployerContributionPercent: v.pipe(
                v.number(),
                v.description("The pensions' employer contribution percent"),
              ),
              EmployerNiSaving: v.pipe(
                v.boolean(),
                v.description("The pensions' employer ni saving"),
              ),
              EmployerNiSavingPercentage: v.pipe(
                v.number(),
                v.description("The pensions' employer ni saving percentage"),
              ),
              Group: v.pipe(v.string(), v.description("The pensions' group")),
              LowerThreshold: v.pipe(v.number(), v.description("The pensions' lower threshold")),
              MetaData: v.pipe(v.partial(v.object({})), v.description("The pensions' meta data")),
              NextRevisionDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The pensions' next revision date"),
              ),
              PensionablePayCodes: v.pipe(
                v.partial(v.object({ PayCode: v.array(v.string()) })),
                v.description("The pensions' pensionable pay codes"),
              ),
              ProRataMethod: v.pipe(
                v.picklist([
                  'NotSet',
                  'Annual260Days',
                  'Annual365Days',
                  'AnnualQualifyingDays',
                  'DaysPerCalendarMonth',
                  'DaysPerTaxPeriod',
                  'WorkingDaysPerCalendarMonth',
                  'WeekDaysPerCalendarMonth',
                ]),
                v.description("The pensions' pro rata method"),
              ),
              ProviderEmployerRef: v.pipe(
                v.string(),
                v.description("The pensions' provider employer ref"),
              ),
              ProviderName: v.pipe(v.string(), v.description("The pensions' provider name")),
              QualifyingPayCodes: v.pipe(
                v.partial(v.object({ PayCode: v.array(v.string()) })),
                v.description("The pensions' qualifying pay codes"),
              ),
              RasRoundingOverride: v.pipe(
                v.picklist([
                  'NotSet',
                  'PennyUp',
                  'PennyDown',
                  'Bankers',
                  'FiveUp',
                  'FiveDown',
                  'Floor',
                  'Ceiling',
                ]),
                v.description("The pensions' ras rounding override"),
              ),
              Revision: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The pensions' revision"),
              ),
              RoundingOption: v.pipe(
                v.picklist([
                  'NotSet',
                  'PennyUp',
                  'PennyDown',
                  'Bankers',
                  'FiveUp',
                  'FiveDown',
                  'Floor',
                  'Ceiling',
                ]),
                v.description("The pensions' rounding option"),
              ),
              SalarySacrifice: v.pipe(v.boolean(), v.description("The pensions' salary sacrifice")),
              SchemeName: v.pipe(v.string(), v.description("The pensions' scheme name")),
              SubGroup: v.pipe(v.string(), v.description("The pensions' sub group")),
              TaxationMethod: v.pipe(
                v.picklist(['NotSet', 'NetBased', 'ReliefAtSource', 'TaxReliefExcluded']),
                v.description("The pensions' taxation method"),
              ),
              UpperThreshold: v.pipe(v.number(), v.description("The pensions' upper threshold")),
              UseAEThresholds: v.pipe(
                v.boolean(),
                v.description("The pensions' use a e thresholds"),
              ),
            }),
          ),
        ),
      }),
    )
    .output(PensionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPensionPensionIdRevisionRevisionNumber: t.procedure
    .input(v.object({ EmployerId: v.string(), PensionId: v.string(), RevisionNumber: v.string() }))
    .output(PensionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPensionPensionIdRevisionRevisionNumber: t.procedure
    .input(v.object({ EmployerId: v.string(), PensionId: v.string(), RevisionNumber: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPensionPensionIdRevisions: t.procedure
    .input(v.object({ EmployerId: v.string(), PensionId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPensionPensionIdEffectiveDate: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        PensionId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(PensionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPensionPensionIdEffectiveDate: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        PensionId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPensions: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdPensions: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        Pension: v.optional(
          v.partial(
            v.object({
              AECompatible: v.pipe(v.boolean(), v.description("The pensions' a e compatible")),
              Certification: v.pipe(
                v.picklist(['NotSet', 'Set1', 'Set2', 'Set3']),
                v.description("The pensions' certification"),
              ),
              Code: v.pipe(v.string(), v.description("The pensions' code")),
              ContributionDeductionDay: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The pensions' contribution deduction day"),
              ),
              EffectiveDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The pensions' effective date"),
              ),
              EmployeeContributionCash: v.pipe(
                v.number(),
                v.description("The pensions' employee contribution cash"),
              ),
              EmployeeContributionPercent: v.pipe(
                v.number(),
                v.description("The pensions' employee contribution percent"),
              ),
              EmployerContributionCash: v.pipe(
                v.number(),
                v.description("The pensions' employer contribution cash"),
              ),
              EmployerContributionPercent: v.pipe(
                v.number(),
                v.description("The pensions' employer contribution percent"),
              ),
              EmployerNiSaving: v.pipe(
                v.boolean(),
                v.description("The pensions' employer ni saving"),
              ),
              EmployerNiSavingPercentage: v.pipe(
                v.number(),
                v.description("The pensions' employer ni saving percentage"),
              ),
              Group: v.pipe(v.string(), v.description("The pensions' group")),
              LowerThreshold: v.pipe(v.number(), v.description("The pensions' lower threshold")),
              MetaData: v.pipe(v.partial(v.object({})), v.description("The pensions' meta data")),
              NextRevisionDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The pensions' next revision date"),
              ),
              PensionablePayCodes: v.pipe(
                v.partial(v.object({ PayCode: v.array(v.string()) })),
                v.description("The pensions' pensionable pay codes"),
              ),
              ProRataMethod: v.pipe(
                v.picklist([
                  'NotSet',
                  'Annual260Days',
                  'Annual365Days',
                  'AnnualQualifyingDays',
                  'DaysPerCalendarMonth',
                  'DaysPerTaxPeriod',
                  'WorkingDaysPerCalendarMonth',
                  'WeekDaysPerCalendarMonth',
                ]),
                v.description("The pensions' pro rata method"),
              ),
              ProviderEmployerRef: v.pipe(
                v.string(),
                v.description("The pensions' provider employer ref"),
              ),
              ProviderName: v.pipe(v.string(), v.description("The pensions' provider name")),
              QualifyingPayCodes: v.pipe(
                v.partial(v.object({ PayCode: v.array(v.string()) })),
                v.description("The pensions' qualifying pay codes"),
              ),
              RasRoundingOverride: v.pipe(
                v.picklist([
                  'NotSet',
                  'PennyUp',
                  'PennyDown',
                  'Bankers',
                  'FiveUp',
                  'FiveDown',
                  'Floor',
                  'Ceiling',
                ]),
                v.description("The pensions' ras rounding override"),
              ),
              Revision: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The pensions' revision"),
              ),
              RoundingOption: v.pipe(
                v.picklist([
                  'NotSet',
                  'PennyUp',
                  'PennyDown',
                  'Bankers',
                  'FiveUp',
                  'FiveDown',
                  'Floor',
                  'Ceiling',
                ]),
                v.description("The pensions' rounding option"),
              ),
              SalarySacrifice: v.pipe(v.boolean(), v.description("The pensions' salary sacrifice")),
              SchemeName: v.pipe(v.string(), v.description("The pensions' scheme name")),
              SubGroup: v.pipe(v.string(), v.description("The pensions' sub group")),
              TaxationMethod: v.pipe(
                v.picklist(['NotSet', 'NetBased', 'ReliefAtSource', 'TaxReliefExcluded']),
                v.description("The pensions' taxation method"),
              ),
              UpperThreshold: v.pipe(v.number(), v.description("The pensions' upper threshold")),
              UseAEThresholds: v.pipe(
                v.boolean(),
                v.description("The pensions' use a e thresholds"),
              ),
            }),
          ),
        ),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPensionsEffectiveDate: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdReportLineReportLineId: t.procedure
    .input(v.object({ EmployerId: v.string(), ReportLineId: v.string() }))
    .output(ReportLineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdReportLines: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdReportingInstructionReportingInstructionId: t.procedure
    .input(v.object({ EmployerId: v.string(), ReportingInstructionId: v.string() }))
    .output(ReportingInstructionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdReportingInstructionReportingInstructionId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        ReportingInstructionId: v.string(),
        ReportingInstruction: v.optional(
          v.partial(
            v.object({
              EndDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The reporting instructions' end date"),
              ),
              StartDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The reporting instructions' start date"),
              ),
              TaxMonth: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The reporting instructions' tax month"),
              ),
              TaxYear: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The reporting instructions' tax year"),
              ),
              Value: v.pipe(v.number(), v.description("The reporting instructions' value")),
            }),
          ),
        ),
      }),
    )
    .output(ReportingInstructionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdReportingInstructionReportingInstructionId: t.procedure
    .input(v.object({ EmployerId: v.string(), ReportingInstructionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdReportingInstructions: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdReportingInstructions: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        ReportingInstruction: v.optional(
          v.partial(
            v.object({
              EndDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The reporting instructions' end date"),
              ),
              StartDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The reporting instructions' start date"),
              ),
              TaxMonth: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The reporting instructions' tax month"),
              ),
              TaxYear: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The reporting instructions' tax year"),
              ),
              Value: v.pipe(v.number(), v.description("The reporting instructions' value")),
            }),
          ),
        ),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRevisionRevisionNumber: t.procedure
    .input(v.object({ EmployerId: v.string(), RevisionNumber: v.string() }))
    .output(EmployerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdRevisionRevisionNumber: t.procedure
    .input(v.object({ EmployerId: v.string(), RevisionNumber: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRevisionRevisionNumberSummary: t.procedure
    .input(v.object({ EmployerId: v.string(), RevisionNumber: v.string() }))
    .output(EmployerSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRevisions: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRevisionsSummary: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactionRtiTransactionId: t.procedure
    .input(v.object({ EmployerId: v.string(), RtiTransactionId: v.string() }))
    .output(RtiTransactionBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdRtiTransactionRtiTransactionId: t.procedure
    .input(v.object({ EmployerId: v.string(), RtiTransactionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactionRtiTransactionIdSummary: t.procedure
    .input(v.object({ EmployerId: v.string(), RtiTransactionId: v.string() }))
    .output(RtiTransactionBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactionRtiTransactionIdTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), RtiTransactionId: v.string(), TagId: v.string() }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdRtiTransactionRtiTransactionIdTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), RtiTransactionId: v.string(), TagId: v.string() }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdRtiTransactionRtiTransactionIdTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), RtiTransactionId: v.string(), TagId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactionRtiTransactionIdTags: t.procedure
    .input(v.object({ EmployerId: v.string(), RtiTransactionId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactions: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactionsSummary: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactionsTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), TagId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactionsTags: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSecretSecretId: t.procedure
    .input(v.object({ EmployerId: v.string(), SecretId: v.string() }))
    .output(EmployerSecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdSecretSecretId: t.procedure
    .input(v.object({ EmployerId: v.string(), SecretId: v.string() }))
    .output(EmployerSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSecretSecretId: t.procedure
    .input(v.object({ EmployerId: v.string(), SecretId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSecrets: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdSecrets: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorId: t.procedure
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string() }))
    .output(SubContractorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdSubContractorSubContractorId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        SubContractor: v.optional(
          v.partial(
            v.object({
              Address: v.pipe(
                v.partial(
                  v.object({
                    Address1: v.pipe(v.string(), v.description("The addresss' line 1")),
                    Address2: v.pipe(v.string(), v.description("The addresss' line 2")),
                    Address3: v.pipe(v.string(), v.description("The addresss' line 3")),
                    Address4: v.pipe(v.string(), v.description("The addresss' line 4")),
                    Country: v.pipe(v.string(), v.description("The addresss' country")),
                    Postcode: v.pipe(v.string(), v.description("The addresss' postcode")),
                  }),
                ),
                v.description("The sub contractors' address"),
              ),
              BankAccount: v.pipe(
                v.partial(
                  v.object({
                    AccountName: v.pipe(
                      v.string(),
                      v.description("The bank accounts' account name"),
                    ),
                    AccountNumber: v.pipe(
                      v.string(),
                      v.description("The bank accounts' account number"),
                    ),
                    BranchName: v.pipe(v.string(), v.description("The bank accounts' branch name")),
                    Reference: v.pipe(v.string(), v.description("The bank accounts' reference")),
                    SortCode: v.pipe(v.string(), v.description("The bank accounts' sort code")),
                  }),
                ),
                v.description("The sub contractors' bank account"),
              ),
              BusinessType: v.pipe(
                v.picklist(['SoleTrader', 'Company', 'Partnership', 'Trust']),
                v.description("The sub contractors' business type"),
              ),
              CompanyName: v.pipe(v.string(), v.description("The sub contractors' company name")),
              CompanyRegistrationNumber: v.pipe(
                v.string(),
                v.description("The sub contractors' company registration number"),
              ),
              Deactivated: v.pipe(v.boolean(), v.description("The sub contractors' deactivated")),
              EffectiveDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The sub contractors' effective date"),
              ),
              FirstName: v.pipe(v.string(), v.description("The sub contractors' first name")),
              Initials: v.pipe(v.string(), v.description("The sub contractors' initials")),
              LastName: v.pipe(v.string(), v.description("The sub contractors' last name")),
              MetaData: v.pipe(
                v.partial(v.object({})),
                v.description("The sub contractors' meta data"),
              ),
              MiddleName: v.pipe(v.string(), v.description("The sub contractors' middle name")),
              NextRevisionDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The sub contractors' next revision date"),
              ),
              NiNumber: v.pipe(v.string(), v.description("The sub contractors' ni number")),
              PartnershipName: v.pipe(
                v.string(),
                v.description("The sub contractors' partnership name"),
              ),
              PartnershipUniqueTaxReference: v.pipe(
                v.string(),
                v.description("The sub contractors' partnership unique tax reference"),
              ),
              PayFrequency: v.pipe(
                v.picklist(['Monthly', 'Weekly']),
                v.description("The sub contractors' pay frequency"),
              ),
              PaymentMethod: v.pipe(
                v.picklist(['NotSet', 'Cash', 'Cheque', 'BACS', 'FasterPayments', 'Other']),
                v.description("The sub contractors' payment method"),
              ),
              Region: v.pipe(
                v.picklist(['NotSet', 'England', 'Scotland', 'Wales']),
                v.description("The sub contractors' region"),
              ),
              Revision: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The sub contractors' revision"),
              ),
              TaxationStatus: v.pipe(
                v.picklist(['Unmatched', 'Net', 'Gross']),
                v.description("The sub contractors' taxation status"),
              ),
              Telephone: v.pipe(v.string(), v.description("The sub contractors' telephone")),
              Territory: v.pipe(
                v.literal('UnitedKingdom'),
                v.description("The sub contractors' territory"),
              ),
              Title: v.pipe(v.string(), v.description("The sub contractors' title")),
              TradingName: v.pipe(v.string(), v.description("The sub contractors' trading name")),
              UniqueTaxReference: v.pipe(
                v.string(),
                v.description("The sub contractors' unique tax reference"),
              ),
              VatRegistered: v.pipe(
                v.boolean(),
                v.description("The sub contractors' vat registered"),
              ),
              VatRegistrationNumber: v.pipe(
                v.string(),
                v.description("The sub contractors' vat registration number"),
              ),
              VerificationDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description("The sub contractors' verification date"),
              ),
              VerificationNumber: v.pipe(
                v.string(),
                v.description("The sub contractors' verification number"),
              ),
              WorksNumber: v.pipe(v.string(), v.description("The sub contractors' works number")),
            }),
          ),
        ),
      }),
    )
    .output(SubContractorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSubContractorSubContractorId: t.procedure
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdSubContractorSubContractorId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        SubContractor: v.optional(
          v.partial(
            v.object({
              Address: v.pipe(
                v.partial(
                  v.object({
                    Address1: v.pipe(v.string(), v.description("The addresss' line 1")),
                    Address2: v.pipe(v.string(), v.description("The addresss' line 2")),
                    Address3: v.pipe(v.string(), v.description("The addresss' line 3")),
                    Address4: v.pipe(v.string(), v.description("The addresss' line 4")),
                    Country: v.pipe(v.string(), v.description("The addresss' country")),
                    Postcode: v.pipe(v.string(), v.description("The addresss' postcode")),
                  }),
                ),
                v.description("The sub contractors' address"),
              ),
              BankAccount: v.pipe(
                v.partial(
                  v.object({
                    AccountName: v.pipe(
                      v.string(),
                      v.description("The bank accounts' account name"),
                    ),
                    AccountNumber: v.pipe(
                      v.string(),
                      v.description("The bank accounts' account number"),
                    ),
                    BranchName: v.pipe(v.string(), v.description("The bank accounts' branch name")),
                    Reference: v.pipe(v.string(), v.description("The bank accounts' reference")),
                    SortCode: v.pipe(v.string(), v.description("The bank accounts' sort code")),
                  }),
                ),
                v.description("The sub contractors' bank account"),
              ),
              BusinessType: v.pipe(
                v.picklist(['SoleTrader', 'Company', 'Partnership', 'Trust']),
                v.description("The sub contractors' business type"),
              ),
              CompanyName: v.pipe(v.string(), v.description("The sub contractors' company name")),
              CompanyRegistrationNumber: v.pipe(
                v.string(),
                v.description("The sub contractors' company registration number"),
              ),
              Deactivated: v.pipe(v.boolean(), v.description("The sub contractors' deactivated")),
              EffectiveDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The sub contractors' effective date"),
              ),
              FirstName: v.pipe(v.string(), v.description("The sub contractors' first name")),
              Initials: v.pipe(v.string(), v.description("The sub contractors' initials")),
              LastName: v.pipe(v.string(), v.description("The sub contractors' last name")),
              MetaData: v.pipe(
                v.partial(v.object({})),
                v.description("The sub contractors' meta data"),
              ),
              MiddleName: v.pipe(v.string(), v.description("The sub contractors' middle name")),
              NextRevisionDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The sub contractors' next revision date"),
              ),
              NiNumber: v.pipe(v.string(), v.description("The sub contractors' ni number")),
              PartnershipName: v.pipe(
                v.string(),
                v.description("The sub contractors' partnership name"),
              ),
              PartnershipUniqueTaxReference: v.pipe(
                v.string(),
                v.description("The sub contractors' partnership unique tax reference"),
              ),
              PayFrequency: v.pipe(
                v.picklist(['Monthly', 'Weekly']),
                v.description("The sub contractors' pay frequency"),
              ),
              PaymentMethod: v.pipe(
                v.picklist(['NotSet', 'Cash', 'Cheque', 'BACS', 'FasterPayments', 'Other']),
                v.description("The sub contractors' payment method"),
              ),
              Region: v.pipe(
                v.picklist(['NotSet', 'England', 'Scotland', 'Wales']),
                v.description("The sub contractors' region"),
              ),
              Revision: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The sub contractors' revision"),
              ),
              TaxationStatus: v.pipe(
                v.picklist(['Unmatched', 'Net', 'Gross']),
                v.description("The sub contractors' taxation status"),
              ),
              Telephone: v.pipe(v.string(), v.description("The sub contractors' telephone")),
              Territory: v.pipe(
                v.literal('UnitedKingdom'),
                v.description("The sub contractors' territory"),
              ),
              Title: v.pipe(v.string(), v.description("The sub contractors' title")),
              TradingName: v.pipe(v.string(), v.description("The sub contractors' trading name")),
              UniqueTaxReference: v.pipe(
                v.string(),
                v.description("The sub contractors' unique tax reference"),
              ),
              VatRegistered: v.pipe(
                v.boolean(),
                v.description("The sub contractors' vat registered"),
              ),
              VatRegistrationNumber: v.pipe(
                v.string(),
                v.description("The sub contractors' vat registration number"),
              ),
              VerificationDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description("The sub contractors' verification date"),
              ),
              VerificationNumber: v.pipe(
                v.string(),
                v.description("The sub contractors' verification number"),
              ),
              WorksNumber: v.pipe(v.string(), v.description("The sub contractors' works number")),
            }),
          ),
        ),
      }),
    )
    .output(SubContractorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisInstructionId: v.string(),
      }),
    )
    .output(CisInstructionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisInstructionId: v.string(),
        CisInstruction: v.optional(
          v.partial(
            v.object({
              CisLineTag: v.pipe(v.string(), v.description("The cis instructions' cis line tag")),
              CisLineType: v.pipe(v.string(), v.description("The cis instructions' cis line type")),
              Description: v.pipe(v.string(), v.description("The cis instructions' description")),
              PayFrequency: v.pipe(
                v.picklist(['Monthly', 'Weekly']),
                v.description("The cis instructions' pay frequency"),
              ),
              PeriodEnd: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The cis instructions' period end"),
              ),
              PeriodStart: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The cis instructions' period start"),
              ),
              TaxYearEnd: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The cis instructions' tax year end"),
              ),
              TaxYearStart: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The cis instructions' tax year start"),
              ),
              UOM: v.pipe(
                v.picklist(['NotSet', 'Minute', 'Hour', 'Day', 'Week', 'Month', 'Year', 'Unit']),
                v.description("The cis instructions' u o m"),
              ),
              Units: v.pipe(v.number(), v.description("The cis instructions' units")),
              VAT: v.pipe(v.number(), v.description("The cis instructions' v a t")),
              Value: v.pipe(v.number(), v.description("The cis instructions' value")),
            }),
          ),
        ),
      }),
    )
    .output(CisInstructionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisInstructionId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisInstructionId: v.string(),
      }),
    )
    .output(CisInstructionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagTagId:
    t.procedure
      .input(
        v.object({
          EmployerId: v.string(),
          SubContractorId: v.string(),
          CisInstructionId: v.string(),
          TagId: v.string(),
        }),
      )
      .output(TagSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagTagId:
    t.procedure
      .input(
        v.object({
          EmployerId: v.string(),
          SubContractorId: v.string(),
          CisInstructionId: v.string(),
          TagId: v.string(),
        }),
      )
      .output(TagSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagTagId:
    t.procedure
      .input(
        v.object({
          EmployerId: v.string(),
          SubContractorId: v.string(),
          CisInstructionId: v.string(),
          TagId: v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTags: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisInstructionId: v.string(),
      }),
    )
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructions: t.procedure
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdSubContractorSubContractorIdCisInstructions: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisInstruction: v.optional(
          v.partial(
            v.object({
              CisLineTag: v.pipe(v.string(), v.description("The cis instructions' cis line tag")),
              CisLineType: v.pipe(v.string(), v.description("The cis instructions' cis line type")),
              Description: v.pipe(v.string(), v.description("The cis instructions' description")),
              PayFrequency: v.pipe(
                v.picklist(['Monthly', 'Weekly']),
                v.description("The cis instructions' pay frequency"),
              ),
              PeriodEnd: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The cis instructions' period end"),
              ),
              PeriodStart: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The cis instructions' period start"),
              ),
              TaxYearEnd: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The cis instructions' tax year end"),
              ),
              TaxYearStart: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The cis instructions' tax year start"),
              ),
              UOM: v.pipe(
                v.picklist(['NotSet', 'Minute', 'Hour', 'Day', 'Week', 'Month', 'Year', 'Unit']),
                v.description("The cis instructions' u o m"),
              ),
              Units: v.pipe(v.number(), v.description("The cis instructions' units")),
              VAT: v.pipe(v.number(), v.description("The cis instructions' v a t")),
              Value: v.pipe(v.number(), v.description("The cis instructions' value")),
            }),
          ),
        ),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructionsTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string(), TagId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructionsTags: t.procedure
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineId: t.procedure
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string(), CisLineId: v.string() }))
    .output(CisLineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineId: t.procedure
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string(), CisLineId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagTagId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisLineId: v.string(),
        TagId: v.string(),
      }),
    )
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagTagId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisLineId: v.string(),
        TagId: v.string(),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagTagId: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisLineId: v.string(),
        TagId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTags: t.procedure
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string(), CisLineId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisLines: t.procedure
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisLinesTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string(), TagId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisLinesTags: t.procedure
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdJournalLines: t.procedure
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdRevisionRevisionNumber: t.procedure
    .input(
      v.object({ EmployerId: v.string(), SubContractorId: v.string(), RevisionNumber: v.string() }),
    )
    .output(SubContractorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSubContractorSubContractorIdRevisionRevisionNumber: t.procedure
    .input(
      v.object({ EmployerId: v.string(), SubContractorId: v.string(), RevisionNumber: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdRevisions: t.procedure
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string(), TagId: v.string() }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdSubContractorSubContractorIdTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string(), TagId: v.string() }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSubContractorSubContractorIdTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string(), TagId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdTagTagIdEffectiveDate: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        TagId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdTags: t.procedure
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdTagsEffectiveDate: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdEffectiveDate: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(SubContractorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSubContractorSubContractorIdEffectiveDate: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractors: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdSubContractors: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        SubContractor: v.optional(
          v.partial(
            v.object({
              Address: v.pipe(
                v.partial(
                  v.object({
                    Address1: v.pipe(v.string(), v.description("The addresss' line 1")),
                    Address2: v.pipe(v.string(), v.description("The addresss' line 2")),
                    Address3: v.pipe(v.string(), v.description("The addresss' line 3")),
                    Address4: v.pipe(v.string(), v.description("The addresss' line 4")),
                    Country: v.pipe(v.string(), v.description("The addresss' country")),
                    Postcode: v.pipe(v.string(), v.description("The addresss' postcode")),
                  }),
                ),
                v.description("The sub contractors' address"),
              ),
              BankAccount: v.pipe(
                v.partial(
                  v.object({
                    AccountName: v.pipe(
                      v.string(),
                      v.description("The bank accounts' account name"),
                    ),
                    AccountNumber: v.pipe(
                      v.string(),
                      v.description("The bank accounts' account number"),
                    ),
                    BranchName: v.pipe(v.string(), v.description("The bank accounts' branch name")),
                    Reference: v.pipe(v.string(), v.description("The bank accounts' reference")),
                    SortCode: v.pipe(v.string(), v.description("The bank accounts' sort code")),
                  }),
                ),
                v.description("The sub contractors' bank account"),
              ),
              BusinessType: v.pipe(
                v.picklist(['SoleTrader', 'Company', 'Partnership', 'Trust']),
                v.description("The sub contractors' business type"),
              ),
              CompanyName: v.pipe(v.string(), v.description("The sub contractors' company name")),
              CompanyRegistrationNumber: v.pipe(
                v.string(),
                v.description("The sub contractors' company registration number"),
              ),
              Deactivated: v.pipe(v.boolean(), v.description("The sub contractors' deactivated")),
              EffectiveDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The sub contractors' effective date"),
              ),
              FirstName: v.pipe(v.string(), v.description("The sub contractors' first name")),
              Initials: v.pipe(v.string(), v.description("The sub contractors' initials")),
              LastName: v.pipe(v.string(), v.description("The sub contractors' last name")),
              MetaData: v.pipe(
                v.partial(v.object({})),
                v.description("The sub contractors' meta data"),
              ),
              MiddleName: v.pipe(v.string(), v.description("The sub contractors' middle name")),
              NextRevisionDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The sub contractors' next revision date"),
              ),
              NiNumber: v.pipe(v.string(), v.description("The sub contractors' ni number")),
              PartnershipName: v.pipe(
                v.string(),
                v.description("The sub contractors' partnership name"),
              ),
              PartnershipUniqueTaxReference: v.pipe(
                v.string(),
                v.description("The sub contractors' partnership unique tax reference"),
              ),
              PayFrequency: v.pipe(
                v.picklist(['Monthly', 'Weekly']),
                v.description("The sub contractors' pay frequency"),
              ),
              PaymentMethod: v.pipe(
                v.picklist(['NotSet', 'Cash', 'Cheque', 'BACS', 'FasterPayments', 'Other']),
                v.description("The sub contractors' payment method"),
              ),
              Region: v.pipe(
                v.picklist(['NotSet', 'England', 'Scotland', 'Wales']),
                v.description("The sub contractors' region"),
              ),
              Revision: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The sub contractors' revision"),
              ),
              TaxationStatus: v.pipe(
                v.picklist(['Unmatched', 'Net', 'Gross']),
                v.description("The sub contractors' taxation status"),
              ),
              Telephone: v.pipe(v.string(), v.description("The sub contractors' telephone")),
              Territory: v.pipe(
                v.literal('UnitedKingdom'),
                v.description("The sub contractors' territory"),
              ),
              Title: v.pipe(v.string(), v.description("The sub contractors' title")),
              TradingName: v.pipe(v.string(), v.description("The sub contractors' trading name")),
              UniqueTaxReference: v.pipe(
                v.string(),
                v.description("The sub contractors' unique tax reference"),
              ),
              VatRegistered: v.pipe(
                v.boolean(),
                v.description("The sub contractors' vat registered"),
              ),
              VatRegistrationNumber: v.pipe(
                v.string(),
                v.description("The sub contractors' vat registration number"),
              ),
              VerificationDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description("The sub contractors' verification date"),
              ),
              VerificationNumber: v.pipe(
                v.string(),
                v.description("The sub contractors' verification number"),
              ),
              WorksNumber: v.pipe(v.string(), v.description("The sub contractors' works number")),
            }),
          ),
        ),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorsTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), TagId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorsTags: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorsEffectiveDate: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSummary: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(EmployerSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), TagId: v.string() }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), TagId: v.string() }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), TagId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdTagTagIdEffectiveDate: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        TagId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdTags: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdTagsEffectiveDate: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionId: t.procedure
    .input(v.object({ EmployerId: v.string(), ThirdPartyTransactionId: v.string() }))
    .output(ThirdPartyTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionId: t.procedure
    .input(v.object({ EmployerId: v.string(), ThirdPartyTransactionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagTagId: t.procedure
    .input(
      v.object({ EmployerId: v.string(), ThirdPartyTransactionId: v.string(), TagId: v.string() }),
    )
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagTagId: t.procedure
    .input(
      v.object({ EmployerId: v.string(), ThirdPartyTransactionId: v.string(), TagId: v.string() }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagTagId: t.procedure
    .input(
      v.object({ EmployerId: v.string(), ThirdPartyTransactionId: v.string(), TagId: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTags: t.procedure
    .input(v.object({ EmployerId: v.string(), ThirdPartyTransactionId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdThirdPartyTransactions: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdThirdPartyTransactionsTagTagId: t.procedure
    .input(v.object({ EmployerId: v.string(), TagId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdThirdPartyTransactionsTags: t.procedure
    .input(v.object({ EmployerId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEffectiveDate: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(EmployerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEffectiveDate: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEffectiveDateSummary: t.procedure
    .input(
      v.object({
        EmployerId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(EmployerSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
