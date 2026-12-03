import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string() })),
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
    .input(v.object({ EmployerId: v.string(), CisLineTypeId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), CisLineTypeId: v.string() })),
  getEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagId: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/CisLineType/{CisLineTypeId}/Tag/{TagId}',
      tags: ['Tagging', 'CIS'],
      summary: 'Get CIS line type tag',
      description: 'Gets the tag from the CIS line type',
      successDescription: 'The tag object.',
    })
    .input(v.object({ EmployerId: v.string(), CisLineTypeId: v.string(), TagId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), CisLineTypeId: v.string(), TagId: v.string() }))
    .output(TagSchema),
  deleteEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/CisLineType/{CisLineTypeId}/Tag/{TagId}',
      tags: ['Tagging', 'CIS'],
      summary: 'Delete CIS line type tag',
      description: 'Deletes a tag from the CIS line type',
    })
    .input(v.object({ EmployerId: v.string(), CisLineTypeId: v.string(), TagId: v.string() })),
  getEmployerEmployerIdCisLineTypeCisLineTypeIdTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/CisLineType/{CisLineTypeId}/Tags',
      tags: ['Tagging', 'CIS'],
      summary: 'Get all tags from the CIS line type',
      description: 'Gets all the tags from the CIS line type',
      successDescription: 'The link collection object.',
    })
    .input(v.object({ EmployerId: v.string(), CisLineTypeId: v.string() }))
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
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), TagId: v.string() }))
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
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), CisTransactionId: v.string() }))
    .output(CisTransactionSchema),
  deleteEmployerEmployerIdCisTransactionCisTransactionId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/CisTransaction/{CisTransactionId}',
      tags: ['CIS'],
      summary: 'Delete the CIS transaction',
      description: 'Deletes the specified CIS transaction',
    })
    .input(v.object({ EmployerId: v.string(), CisTransactionId: v.string() })),
  getEmployerEmployerIdCisTransactions: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/CisTransactions',
      tags: ['CIS'],
      summary: 'Get all CIS transactions for the employer',
      description: 'Get links for all CIS transactions for the specified employer',
      successDescription: 'The link collection object.',
    })
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), DpsMessageId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), DpsMessageId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), DpsMessageId: v.string() })),
  patchEmployerEmployerIdDpsMessageDpsMessageId: oc
    .route({
      method: 'PATCH',
      path: '/Employer/{EmployerId}/DpsMessage/{DpsMessageId}',
      tags: ['DpsMessage'],
      summary: 'Patches the DPS message',
      description: 'Patches the specified DPS message with the supplied values',
      successDescription: 'The dps message object.',
    })
    .input(v.object({ EmployerId: v.string(), DpsMessageId: v.string() }))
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
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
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
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string(), AEAssessmentId: v.string() }))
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
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), AEAssessmentId: v.string() }),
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
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string(), CommentaryId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() }))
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
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), PayInstructionId: v.string() }),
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
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), PayInstructionId: v.string() }),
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
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        PayInstructionId: v.string(),
        TagId: v.string(),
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
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        PayInstructionId: v.string(),
        TagId: v.string(),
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
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        PayInstructionId: v.string(),
        TagId: v.string(),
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
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), PayInstructionId: v.string() }),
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
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string(), TagId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string(), PayLineId: v.string() }))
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
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        PayLineId: v.string(),
        TagId: v.string(),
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
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        PayLineId: v.string(),
        TagId: v.string(),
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
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        PayLineId: v.string(),
        TagId: v.string(),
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
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string(), PayLineId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string(), TagId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string(), RevisionNumber: v.string() }))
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
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), RevisionNumber: v.string() }),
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
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string(), RevisionNumber: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string(), SecretId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string(), SecretId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string(), SecretId: v.string() })),
  getEmployerEmployerIdEmployeeEmployeeIdSecrets: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/Secrets',
      tags: ['Employee'],
      summary: 'Get all employee secret links',
      description: 'Get all the employee secret links',
      successDescription: 'The link collection object.',
    })
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string(), TagId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string(), TagId: v.string() }))
    .output(TagSchema),
  deleteEmployerEmployerIdEmployeeEmployeeIdTagTagId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/Employee/{EmployeeId}/Tag/{TagId}',
      tags: ['Tagging'],
      summary: 'Delete employee tag',
      description: 'Deletes a tag from the employee',
    })
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string(), TagId: v.string() })),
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
    .input(v.object({ EmployerId: v.string(), EmployeeId: v.string() }))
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
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), TagId: v.string() }))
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
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), HolidaySchemeId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), HolidaySchemeId: v.string() })),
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
      v.object({ EmployerId: v.string(), HolidaySchemeId: v.string(), RevisionNumber: v.string() }),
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
      v.object({ EmployerId: v.string(), HolidaySchemeId: v.string(), RevisionNumber: v.string() }),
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
    .input(v.object({ EmployerId: v.string(), HolidaySchemeId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), HolidaySchemeId: v.string(), TagId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), HolidaySchemeId: v.string(), TagId: v.string() }))
    .output(TagSchema),
  deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/HolidayScheme/{HolidaySchemeId}/Tag/{TagId}',
      tags: ['Tagging', 'HolidayScheme'],
      summary: 'Delete holiday scheme tag',
      description: 'Deletes a tag from the holiday scheme',
    })
    .input(v.object({ EmployerId: v.string(), HolidaySchemeId: v.string(), TagId: v.string() })),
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
    .input(v.object({ EmployerId: v.string(), HolidaySchemeId: v.string() }))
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
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), TagId: v.string() }))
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
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), JournalInstructionId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), JournalInstructionId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), JournalInstructionId: v.string() })),
  getEmployerEmployerIdJournalInstructions: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/JournalInstructions',
      tags: ['Journals'],
      summary: 'Gets the Journal instructions from the specified employer',
      description: 'Get links to all journal instructions for the specified employer',
      successDescription: 'The link collection object.',
    })
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), JournalLineId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), JournalLineId: v.string(), TagId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), JournalLineId: v.string(), TagId: v.string() }))
    .output(TagSchema),
  deleteEmployerEmployerIdJournalLineJournalLineIdTagTagId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/JournalLine/{JournalLineId}/Tag/{TagId}',
      tags: ['Tagging', 'JournalLine'],
      summary: 'Delete journal line tag',
      description: 'Deletes a tag from the journal line',
    })
    .input(v.object({ EmployerId: v.string(), JournalLineId: v.string(), TagId: v.string() })),
  getEmployerEmployerIdJournalLineJournalLineIdTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/JournalLine/{JournalLineId}/Tags',
      tags: ['Tagging', 'JournalLine'],
      summary: 'Get tags from journal line',
      description: 'Gets all tags from the journal line',
      successDescription: 'The link collection object.',
    })
    .input(v.object({ EmployerId: v.string(), JournalLineId: v.string() }))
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
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), TagId: v.string() }))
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
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), NominalCodeId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), NominalCodeId: v.string() })),
  getEmployerEmployerIdNominalCodeNominalCodeIdPayCodes: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/NominalCode/{NominalCodeId}/PayCodes',
      tags: ['PayCode'],
      summary: 'Gets the pay codes by nominal code',
      description: 'Get the pay codes that share the specified nominal code',
      successDescription: 'The link collection object.',
    })
    .input(v.object({ EmployerId: v.string(), NominalCodeId: v.string() }))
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
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), PayCodeId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), PayCodeId: v.string() })),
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
    .input(v.object({ EmployerId: v.string(), PayCodeId: v.string(), RevisionNumber: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), PayCodeId: v.string(), RevisionNumber: v.string() })),
  getEmployerEmployerIdPayCodePayCodeIdRevisions: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PayCode/{PayCodeId}/Revisions',
      tags: ['PayCode'],
      summary: 'Get all revisions of the Pay Code',
      description: 'Returns links to all revisions of the pay code',
      successDescription: 'The link collection object.',
    })
    .input(v.object({ EmployerId: v.string(), PayCodeId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), PayCodeId: v.string(), TagId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), PayCodeId: v.string(), TagId: v.string() }))
    .output(TagSchema),
  deleteEmployerEmployerIdPayCodePayCodeIdTagTagId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/PayCode/{PayCodeId}/Tag/{TagId}',
      tags: ['Tagging'],
      summary: 'Delete pay code tag',
      description: 'Deletes a tag from the pay code',
    })
    .input(v.object({ EmployerId: v.string(), PayCodeId: v.string(), TagId: v.string() })),
  getEmployerEmployerIdPayCodePayCodeIdTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PayCode/{PayCodeId}/Tags',
      tags: ['Tagging'],
      summary: 'Get all pay code tags',
      description: 'Gets all the tags from the pay code',
      successDescription: 'The link collection object.',
    })
    .input(v.object({ EmployerId: v.string(), PayCodeId: v.string() }))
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
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), TagId: v.string() }))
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
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string() })),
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
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() })),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdAEAssessments: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PaySchedule/{PayScheduleId}/PayRun/{PayRunId}/AEAssessments',
      tags: ['AEAssessment', 'PayRun'],
      summary: 'Get the auto enrolment assessments',
      description: 'Gets all auto enrolment assessments from the specified pay run',
      successDescription: 'The link collection object.',
    })
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }))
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
      v.object({
        EmployerId: v.string(),
        PayScheduleId: v.string(),
        PayRunId: v.string(),
        EmployeeId: v.string(),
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
      v.object({
        EmployerId: v.string(),
        PayScheduleId: v.string(),
        PayRunId: v.string(),
        EmployeeId: v.string(),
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
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }))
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
      v.object({
        EmployerId: v.string(),
        PayScheduleId: v.string(),
        PayRunId: v.string(),
        TagId: v.string(),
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
      v.object({
        EmployerId: v.string(),
        PayScheduleId: v.string(),
        PayRunId: v.string(),
        TagId: v.string(),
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
      v.object({
        EmployerId: v.string(),
        PayScheduleId: v.string(),
        PayRunId: v.string(),
        TagId: v.string(),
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
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string(), TagId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string(), TagId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string(), TagId: v.string() }))
    .output(TagSchema),
  deleteEmployerEmployerIdPaySchedulePayScheduleIdTagTagId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/PaySchedule/{PayScheduleId}/Tag/{TagId}',
      tags: ['Tagging'],
      summary: 'Delete pay schedule tag',
      description: 'Deletes a tag from the pay schedule',
    })
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string(), TagId: v.string() })),
  getEmployerEmployerIdPaySchedulePayScheduleIdTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/PaySchedule/{PayScheduleId}/Tags',
      tags: ['Tagging'],
      summary: 'Get all pay schedule tags',
      description: 'Gets all the tags from the pay schedule',
      successDescription: 'The link collection object.',
    })
    .input(v.object({ EmployerId: v.string(), PayScheduleId: v.string() }))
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
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), TagId: v.string() }))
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
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), PensionId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), PensionId: v.string() })),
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
    .input(v.object({ EmployerId: v.string(), PensionId: v.string(), RevisionNumber: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), PensionId: v.string(), RevisionNumber: v.string() })),
  getEmployerEmployerIdPensionPensionIdRevisions: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Pension/{PensionId}/Revisions',
      tags: ['Pension'],
      summary: 'Get all pension revisions',
      description: 'Returns links to all revisions of the pension',
      successDescription: 'The link collection object.',
    })
    .input(v.object({ EmployerId: v.string(), PensionId: v.string() }))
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
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), ReportLineId: v.string() }))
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
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), ReportingInstructionId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), ReportingInstructionId: v.string() })),
  getEmployerEmployerIdReportingInstructions: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/ReportingInstructions',
      tags: ['ReportLineInstruction'],
      summary: 'Gets the reporting instructions from the specified employer',
      description: 'Get links to all pay instructions for the specified employee',
      successDescription: 'The link collection object.',
    })
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), RevisionNumber: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), RevisionNumber: v.string() })),
  getEmployerEmployerIdRevisionRevisionNumberSummary: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Revision/{RevisionNumber}/Summary',
      tags: ['Employer'],
      summary: 'Gets the employer summary by revision number',
      description: 'Get the employer revision summary matching the specified revision number',
      successDescription: 'The employer summary object.',
    })
    .input(v.object({ EmployerId: v.string(), RevisionNumber: v.string() }))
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
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), RtiTransactionId: v.string() }))
    .output(RtiTransactionBaseSchema),
  deleteEmployerEmployerIdRtiTransactionRtiTransactionId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/RtiTransaction/{RtiTransactionId}',
      tags: ['RTI'],
      summary: 'Delete the RTI transaction',
      description: 'Deletes the specified RTI transaction',
    })
    .input(v.object({ EmployerId: v.string(), RtiTransactionId: v.string() })),
  getEmployerEmployerIdRtiTransactionRtiTransactionIdSummary: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/RtiTransaction/{RtiTransactionId}/Summary',
      tags: ['RTI'],
      summary: 'Get the RTI transaction summary',
      description: 'Returns the specified RTI transaction summary data excluding some poroperties',
      successDescription: 'The rti transaction base object.',
    })
    .input(v.object({ EmployerId: v.string(), RtiTransactionId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), RtiTransactionId: v.string(), TagId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), RtiTransactionId: v.string(), TagId: v.string() }))
    .output(TagSchema),
  deleteEmployerEmployerIdRtiTransactionRtiTransactionIdTagTagId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/RtiTransaction/{RtiTransactionId}/Tag/{TagId}',
      tags: ['Tagging'],
      summary: 'Delete RTI transaction tag',
      description: 'Deletes a tag from the RTI transaction',
    })
    .input(v.object({ EmployerId: v.string(), RtiTransactionId: v.string(), TagId: v.string() })),
  getEmployerEmployerIdRtiTransactionRtiTransactionIdTags: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/RtiTransaction/{RtiTransactionId}/Tags',
      tags: ['Tagging'],
      summary: 'Get all tags from RTI transaction',
      description: 'Gets all the tags from the RTI transaction',
      successDescription: 'The link collection object.',
    })
    .input(v.object({ EmployerId: v.string(), RtiTransactionId: v.string() }))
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
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), TagId: v.string() }))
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
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), SecretId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), SecretId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), SecretId: v.string() })),
  getEmployerEmployerIdSecrets: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Secrets',
      tags: ['Employer'],
      summary: 'Get all employer secret links',
      description: 'Get all the employer secret links',
      successDescription: 'The link collection object.',
    })
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string() })),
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
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisInstructionId: v.string(),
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
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisInstructionId: v.string(),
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
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisInstructionId: v.string(),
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
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisInstructionId: v.string(),
        TagId: v.string(),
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
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisInstructionId: v.string(),
        TagId: v.string(),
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
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisInstructionId: v.string(),
        TagId: v.string(),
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
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisInstructionId: v.string(),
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
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string(), TagId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string(), CisLineId: v.string() }))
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
      v.object({ EmployerId: v.string(), SubContractorId: v.string(), CisLineId: v.string() }),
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
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisLineId: v.string(),
        TagId: v.string(),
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
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisLineId: v.string(),
        TagId: v.string(),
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
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisLineId: v.string(),
        TagId: v.string(),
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
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string(), CisLineId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string(), TagId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string() }))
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
      v.object({ EmployerId: v.string(), SubContractorId: v.string(), RevisionNumber: v.string() }),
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
      v.object({ EmployerId: v.string(), SubContractorId: v.string(), RevisionNumber: v.string() }),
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
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string(), TagId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string(), TagId: v.string() }))
    .output(TagSchema),
  deleteEmployerEmployerIdSubContractorSubContractorIdTagTagId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/SubContractor/{SubContractorId}/Tag/{TagId}',
      tags: ['Tagging', 'CIS'],
      summary: 'Delete sub contractor tag',
      description: 'Deletes a tag from the sub contractor',
    })
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string(), TagId: v.string() })),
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
    .input(v.object({ EmployerId: v.string(), SubContractorId: v.string() }))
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
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), TagId: v.string() }))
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
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), TagId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), TagId: v.string() }))
    .output(TagSchema),
  deleteEmployerEmployerIdTagTagId: oc
    .route({
      method: 'DELETE',
      path: '/Employer/{EmployerId}/Tag/{TagId}',
      tags: ['Tagging'],
      summary: 'Delete employer tag',
      description: 'Deletes a tag from the employer',
    })
    .input(v.object({ EmployerId: v.string(), TagId: v.string() })),
  getEmployerEmployerIdTagTagIdEffectiveDate: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/Tag/{TagId}/{EffectiveDate}',
      tags: ['Tagging'],
      summary: 'Get employer revision tag',
      description: 'Gets the tag from the employer revision',
      successDescription: 'The tag object.',
    })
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
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), ThirdPartyTransactionId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), ThirdPartyTransactionId: v.string() })),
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
      v.object({ EmployerId: v.string(), ThirdPartyTransactionId: v.string(), TagId: v.string() }),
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
      v.object({ EmployerId: v.string(), ThirdPartyTransactionId: v.string(), TagId: v.string() }),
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
      v.object({ EmployerId: v.string(), ThirdPartyTransactionId: v.string(), TagId: v.string() }),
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
    .input(v.object({ EmployerId: v.string(), ThirdPartyTransactionId: v.string() }))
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
    .input(v.object({ EmployerId: v.string() }))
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
    .input(v.object({ EmployerId: v.string(), TagId: v.string() }))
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
    .input(v.object({ EmployerId: v.string() }))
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
    ),
  getEmployerEmployerIdEffectiveDateSummary: oc
    .route({
      method: 'GET',
      path: '/Employer/{EmployerId}/{EffectiveDate}/Summary',
      tags: ['Employer'],
      summary: 'Get employer summary by effective date.',
      description: 'Gets the employer summary for the specified effective date.',
      successDescription: 'The employer summary object.',
    })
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
    .input(v.object({ TagId: v.string() }))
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
    .input(
      v.object({
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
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
    .input(
      v.object({
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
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
    .input(v.object({ JobId: v.string() })),
  getJobsBatchJobIdInfo: oc
    .route({
      method: 'GET',
      path: '/Jobs/Batch/{JobId}/Info',
      tags: ['Jobs'],
      summary: 'Get the Batch job information',
      description: 'Return the the Batch job information',
      successDescription: 'The job info object.',
    })
    .input(v.object({ JobId: v.string() }))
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
    .input(v.object({ JobId: v.string() })),
  getJobsBatchJobIdStatus: oc
    .route({
      method: 'GET',
      path: '/Jobs/Batch/{JobId}/Status',
      tags: ['Jobs'],
      summary: 'Get the Batch job status',
      description: 'Return the the Batch job status',
      successDescription: 'The current status of the job',
    })
    .input(v.object({ JobId: v.string() })),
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
    .input(v.object({ JobId: v.string() })),
  getJobsCisJobIdInfo: oc
    .route({
      method: 'GET',
      path: '/Jobs/Cis/{JobId}/Info',
      tags: ['Jobs'],
      summary: 'Get the CIS job information',
      description: 'Return the the CIS job information',
      successDescription: 'The job info object.',
    })
    .input(v.object({ JobId: v.string() }))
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
    .input(v.object({ JobId: v.string() })),
  getJobsCisJobIdStatus: oc
    .route({
      method: 'GET',
      path: '/Jobs/Cis/{JobId}/Status',
      tags: ['Jobs'],
      summary: 'Get the CIS job status',
      description: 'Return the the CIS job status',
      successDescription: 'The current status of the job',
    })
    .input(v.object({ JobId: v.string() })),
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
    .input(v.object({ JobId: v.string() })),
  getJobsDpsJobIdInfo: oc
    .route({
      method: 'GET',
      path: '/Jobs/Dps/{JobId}/Info',
      tags: ['Jobs'],
      summary: 'Get the DPS job information',
      description: 'Return the the DPS job information',
      successDescription: 'The job info object.',
    })
    .input(v.object({ JobId: v.string() }))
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
    .input(v.object({ JobId: v.string() })),
  getJobsDpsJobIdStatus: oc
    .route({
      method: 'GET',
      path: '/Jobs/Dps/{JobId}/Status',
      tags: ['Jobs'],
      summary: 'Get the DPS job status',
      description: 'Return the the DPS job status',
      successDescription: 'The current status of the job',
    })
    .input(v.object({ JobId: v.string() })),
  getJobsEmployerEmployerId: oc
    .route({
      method: 'GET',
      path: '/Jobs/Employer/{EmployerId}',
      tags: ['Jobs'],
      summary: 'Gets all jobs relating to the employer.',
      description: 'Returns all job information objects for the specified employer.',
      successDescription: 'The serialised array of JobInfo objects',
    })
    .input(v.object({ EmployerId: v.string() }))
    .output(v.file()),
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
    .input(v.object({ JobId: v.string() })),
  getJobsPayRunsJobIdInfo: oc
    .route({
      method: 'GET',
      path: '/Jobs/PayRuns/{JobId}/Info',
      tags: ['Jobs'],
      summary: 'Get the pay run job information',
      description: 'Return the the payrun job information',
      successDescription: 'The job info object.',
    })
    .input(v.object({ JobId: v.string() }))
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
    .input(v.object({ JobId: v.string() })),
  getJobsPayRunsJobIdStatus: oc
    .route({
      method: 'GET',
      path: '/Jobs/PayRuns/{JobId}/Status',
      tags: ['Jobs'],
      summary: 'Get the pay run job status',
      description: 'Return the the payrun job status',
      successDescription: 'The current status of the job',
    })
    .input(v.object({ JobId: v.string() })),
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
    .input(v.object({ JobId: v.string() })),
  getJobsRtiJobIdInfo: oc
    .route({
      method: 'GET',
      path: '/Jobs/Rti/{JobId}/Info',
      tags: ['Jobs'],
      summary: 'Get the RTI job information',
      description: 'Return the the RTI job information',
      successDescription: 'The job info object.',
    })
    .input(v.object({ JobId: v.string() }))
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
    .input(v.object({ JobId: v.string() })),
  getJobsRtiJobIdStatus: oc
    .route({
      method: 'GET',
      path: '/Jobs/Rti/{JobId}/Status',
      tags: ['Jobs'],
      summary: 'Get the RTI job status',
      description: 'Return the the RTI job status',
      successDescription: 'The current status of the job',
    })
    .input(v.object({ JobId: v.string() })),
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
    .input(v.object({ JobId: v.string() })),
  getJobsThirdPartyJobIdInfo: oc
    .route({
      method: 'GET',
      path: '/Jobs/ThirdParty/{JobId}/Info',
      tags: ['Jobs'],
      summary: 'Get the Third Party job information',
      description: 'Return the the Third Party job information',
      successDescription: 'The job info object.',
    })
    .input(v.object({ JobId: v.string() }))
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
    .input(v.object({ JobId: v.string() })),
  getJobsThirdPartyJobIdStatus: oc
    .route({
      method: 'GET',
      path: '/Jobs/ThirdParty/{JobId}/Status',
      tags: ['Jobs'],
      summary: 'Get the Third Party job status',
      description: 'Return the the Third Party job status',
      successDescription: 'The current status of the job',
    })
    .input(v.object({ JobId: v.string() })),
  getJournalInstructionJournalInstructionId: oc
    .route({
      method: 'GET',
      path: '/JournalInstruction/{JournalInstructionId}',
      tags: ['Journals'],
      summary: 'Gets the Journal instructions template for the application',
      description: 'Retrurns the specified journal instruction from the application',
      successDescription: 'The journal instruction object.',
    })
    .input(v.object({ JournalInstructionId: v.string() }))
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
    .input(v.object({ JournalInstructionId: v.string() }))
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
    .input(v.object({ JournalInstructionId: v.string() })),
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
    .input(v.object({ PermissionId: v.string() }))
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
    .input(v.object({ PermissionId: v.string() }))
    .output(PermissionSchema),
  deletePermissionPermissionId: oc
    .route({
      method: 'DELETE',
      path: '/Permission/{PermissionId}',
      tags: ['Permission'],
      summary: 'Deletes the permission object',
      description: 'Deletes the permission object from the application',
    })
    .input(v.object({ PermissionId: v.string() })),
  patchPermissionPermissionId: oc
    .route({
      method: 'PATCH',
      path: '/Permission/{PermissionId}',
      tags: ['Permission'],
      summary: 'Patch permission object',
      description: 'Patch the permission object at the specified resource location',
      successDescription: 'The permission object.',
    })
    .input(v.object({ PermissionId: v.string() }))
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
    .input(v.object({ PermissionId: v.string(), TagId: v.string() }))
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
    .input(v.object({ PermissionId: v.string(), TagId: v.string() }))
    .output(TagSchema),
  deletePermissionPermissionIdTagTagId: oc
    .route({
      method: 'DELETE',
      path: '/Permission/{PermissionId}/Tag/{TagId}',
      tags: ['Tagging', 'Permission'],
      summary: 'Delete Permission tag',
      description: 'Deletes a tag from the Permission',
    })
    .input(v.object({ PermissionId: v.string(), TagId: v.string() })),
  getPermissionPermissionIdTags: oc
    .route({
      method: 'GET',
      path: '/Permission/{PermissionId}/Tags',
      tags: ['Tagging', 'Permission'],
      summary: 'Get tags from Permission',
      description: 'Gets all tags from the Permission',
      successDescription: 'The link collection object.',
    })
    .input(v.object({ PermissionId: v.string() }))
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
    .input(v.object({ TagId: v.string() }))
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
    .output(v.file()),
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
      v.object({
        EmployerKey: v.string(),
        EmployeeKey: v.string(),
        ActiveOn: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        FromDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        ToDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        Type: v.optional(v.string()),
      }),
    )
    .output(v.file()),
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
      v.object({
        EmployerKey: v.string(),
        PayScheduleKey: v.string(),
        TaxYear: v.string(),
        TaxPeriod: v.optional(v.string()),
        TransformDefinitionKey: v.optional(v.string()),
      }),
    )
    .output(v.file()),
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
      v.object({
        EmployerKey: v.string(),
        FromDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        ToDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        MessageTypes: v.optional(v.string()),
        MessageStatuses: v.optional(v.string()),
        StartIndex: v.optional(v.string()),
        MaxIndex: v.optional(v.string()),
      }),
    )
    .output(v.file()),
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
    .input(
      v.object({
        EmployerKey: v.string(),
        ContextDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(v.file()),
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
      v.object({
        EmployerKey: v.string(),
        PayScheduleKey: v.string(),
        TaxYear: v.string(),
        TaxPeriod: v.optional(v.string()),
        StartIndex: v.optional(v.string()),
        MaxIndex: v.optional(v.string()),
      }),
    )
    .output(v.file()),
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
      v.object({
        EmployerKey: v.string(),
        HolidayYearEnd: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        EmployeeCodes: v.optional(v.string()),
        StartIndex: v.optional(v.string()),
        MaxIndex: v.optional(v.string()),
      }),
    )
    .output(v.file()),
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
      v.object({
        EmployerKey: v.string(),
        PayFrequency: v.string(),
        TaxYear: v.string(),
        TaxPeriod: v.optional(v.string()),
        LedgerTarget: v.string(),
      }),
    )
    .output(v.file()),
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
    .input(v.object({ EmployerKey: v.string(), EmployeeKey: v.string() }))
    .output(v.file()),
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
      v.object({
        EmployerKey: v.string(),
        PayScheduleKey: v.string(),
        TaxYear: v.string(),
        TaxPeriod: v.optional(v.string()),
        StartIndex: v.optional(v.string()),
        MaxIndex: v.optional(v.string()),
      }),
    )
    .output(v.file()),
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
    .input(v.object({ EmployerKey: v.string(), PayScheduleKey: v.string() }))
    .output(v.file()),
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
      v.object({
        EmployerKey: v.string(),
        PayScheduleKey: v.string(),
        TaxYear: v.string(),
        StartIndex: v.optional(v.string()),
        MaxIndex: v.optional(v.string()),
      }),
    )
    .output(v.file()),
  getReportP32Run: oc
    .route({
      method: 'GET',
      path: '/Report/P32/run',
      tags: ['Reports'],
      summary: 'Runs the P32 report',
      description: 'Returns the result of the executed P32 report for the given query parameters',
      successDescription: 'The result of the P32 report execution',
    })
    .input(v.object({ EmployerKey: v.string(), TaxYear: v.string() }))
    .output(v.file()),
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
    .input(v.object({ EmployerKey: v.string(), TaxYear: v.string() }))
    .output(v.file()),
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
      v.object({
        EmployerKey: v.string(),
        EmployeeKey: v.string(),
        TransformDefinitionKey: v.optional(v.string()),
      }),
    )
    .output(v.file()),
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
      v.object({
        EmployerKey: v.string(),
        TaxYear: v.string(),
        EmployeeCodes: v.optional(v.string()),
        TransformDefinitionKey: v.optional(v.string()),
        StartIndex: v.optional(v.string()),
        MaxIndex: v.optional(v.string()),
      }),
    )
    .output(v.file()),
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
      v.object({
        EmployerKey: v.string(),
        PayScheduleKey: v.string(),
        TaxYear: v.string(),
        PaymentDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        PensionKey: v.string(),
        MessageFunctionCode: v.string(),
        TransformDefinitionKey: v.optional(v.string()),
      }),
    )
    .output(v.file()),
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
      v.object({
        EmployerKey: v.string(),
        PayScheduleKey: v.string(),
        TaxYear: v.string(),
        PaymentDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        PensionKey: v.string(),
        MessageFunctionCode: v.string(),
        IntermediaryId: v.string(),
        DocumentId: v.string(),
      }),
    )
    .output(v.file()),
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
      v.object({
        EmployerKey: v.string(),
        PayScheduleKey: v.string(),
        TaxYear: v.string(),
        EmployeeCodes: v.optional(v.string()),
        TransformDefinitionKey: v.optional(v.string()),
        StartIndex: v.optional(v.string()),
        MaxIndex: v.optional(v.string()),
        PaymentDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        PublicationDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(v.file()),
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
      v.object({
        EmployerKey: v.string(),
        PayScheduleKey: v.string(),
        TaxYear: v.string(),
        EmployeeCodes: v.optional(v.string()),
        TransformDefinitionKey: v.optional(v.string()),
        StartIndex: v.optional(v.string()),
        MaxIndex: v.optional(v.string()),
        PaymentDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    )
    .output(v.file()),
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
    .input(v.object({ EmployerKey: v.string(), TaxYear: v.string(), PensionKey: v.string() }))
    .output(v.file()),
  getReportReportDefinitionId: oc
    .route({
      method: 'GET',
      path: '/Report/{ReportDefinitionId}',
      tags: ['Reports'],
      summary: 'Get the report definition',
      description: 'Returns the specified report definition from the authroised application',
      successDescription: 'The report definition object.',
    })
    .input(v.object({ ReportDefinitionId: v.string() }))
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
      v.object({
        ReportDefinitionId: v.string(),
        ReportDefinition: v.optional(
          v.partial(
            v.object({
              Active: v.pipe(v.boolean(), v.description("The report definitions' active")),
              Readonly: v.pipe(v.boolean(), v.description("The report definitions' readonly")),
              ReportQuery: v.pipe(
                v.partial(
                  v.object({
                    Encoding: v.pipe(v.string(), v.description("The querys' encoding")),
                    ExcludeNullOrEmptyElements: v.pipe(
                      v.boolean(),
                      v.description("The querys' exclude null or empty elements"),
                    ),
                    Groups: v.pipe(
                      v.partial(
                        v.object({
                          Group: v.array(
                            v.partial(
                              v.object({
                                '@GroupName': v.pipe(
                                  v.string(),
                                  v.description("The entity groups' group name"),
                                ),
                                '@ItemName': v.pipe(
                                  v.string(),
                                  v.description("The entity groups' item name"),
                                ),
                                '@LoopExpression': v.pipe(
                                  v.string(),
                                  v.description("The entity groups' loop expression"),
                                ),
                                '@Predicate': v.pipe(
                                  v.string(),
                                  v.description("The entity groups' predicate"),
                                ),
                                '@Selector': v.pipe(
                                  v.string(),
                                  v.description("The entity groups' selector"),
                                ),
                                '@UniqueKeyVariable': v.pipe(
                                  v.string(),
                                  v.description("The entity groups' unique key variable"),
                                ),
                                Condition: v.pipe(
                                  v.array(
                                    v.partial(
                                      v.object({
                                        '@ValueA': v.pipe(
                                          v.string(),
                                          v.description("The compare condition bases' value a"),
                                        ),
                                        '@ValueB': v.pipe(
                                          v.string(),
                                          v.description("The compare condition bases' value b"),
                                        ),
                                      }),
                                    ),
                                  ),
                                  v.description("The entity groups' conditions"),
                                ),
                                Filter: v.pipe(
                                  v.array(
                                    v.partial(
                                      v.object({
                                        '@IsOr': v.pipe(
                                          v.boolean(),
                                          v.description("The filter bases' is or"),
                                        ),
                                        '@Property': v.pipe(
                                          v.string(),
                                          v.description("The filter bases' property"),
                                        ),
                                        '@Value': v.pipe(
                                          v.string(),
                                          v.description("The filter bases' value"),
                                        ),
                                      }),
                                    ),
                                  ),
                                  v.description("The entity groups' filters"),
                                ),
                                Order: v.pipe(
                                  v.array(
                                    v.partial(
                                      v.object({
                                        '@Property': v.pipe(
                                          v.string(),
                                          v.description("The order by bases' property"),
                                        ),
                                      }),
                                    ),
                                  ),
                                  v.description("The entity groups' ordering"),
                                ),
                                Output: v.pipe(
                                  v.array(
                                    v.partial(
                                      v.object({
                                        '@MaxLength': v.pipe(
                                          v.string(),
                                          v.description("The output bases' max length"),
                                        ),
                                        '@Output': v.pipe(
                                          v.picklist([
                                            'Element',
                                            'Attribute',
                                            'Variable',
                                            'VariableSum',
                                            'VariableAppend',
                                            'VariablePrepend',
                                            'ElementDatePart',
                                            'InnerText',
                                          ]),
                                          v.description("The output bases' output"),
                                        ),
                                      }),
                                    ),
                                  ),
                                  v.description("The entity groups' outputs"),
                                ),
                              }),
                            ),
                          ),
                        }),
                      ),
                      v.description("The querys' groups"),
                    ),
                    RootNodeName: v.pipe(v.string(), v.description("The querys' root node name")),
                    SuppressMetricAttributes: v.pipe(
                      v.boolean(),
                      v.description("The querys' suppress metric attributes"),
                    ),
                    Variables: v.pipe(
                      v.partial(
                        v.object({
                          Variable: v.array(
                            v.partial(
                              v.object({
                                '@Name': v.pipe(
                                  v.string(),
                                  v.description("The name value pairs' name"),
                                ),
                                '@Value': v.pipe(
                                  v.string(),
                                  v.description("The name value pairs' value"),
                                ),
                              }),
                            ),
                          ),
                        }),
                      ),
                      v.description("The querys' variables"),
                    ),
                  }),
                ),
                v.description("The report definitions' report query"),
              ),
              SupportedTransforms: v.pipe(
                v.string(),
                v.description("The report definitions' supported transforms"),
              ),
              Title: v.pipe(v.string(), v.description("The report definitions' title")),
              Version: v.pipe(v.string(), v.description("The report definitions' version")),
            }),
          ),
        ),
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
    .input(v.object({ ReportDefinitionId: v.string() })),
  getReportReportDefinitionIdRun: oc
    .route({
      method: 'GET',
      path: '/Report/{ReportDefinitionId}/run',
      tags: ['Reports'],
      summary: 'Runs the specified report definition',
      description: 'Returns the result of the executed report definition',
      successDescription: 'The result of the report execution',
    })
    .input(v.object({ ReportDefinitionId: v.string() }))
    .output(v.file()),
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
    .input(v.object({ DtoDataType: v.string() }))
    .output(v.file()),
  getSecretSecretId: oc
    .route({
      method: 'GET',
      path: '/Secret/{SecretId}',
      tags: ['Application'],
      summary: 'Get Application secret',
      description: 'Get the public visible Application secret object',
      successDescription: 'The application secret object.',
    })
    .input(v.object({ SecretId: v.string() }))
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
    .input(v.object({ SecretId: v.string() }))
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
    .input(v.object({ SecretId: v.string() })),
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
    .input(v.object({ DtoDataType: v.string() }))
    .output(v.file()),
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
    .input(v.object({ TransformDefinitionId: v.string() }))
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
      v.object({
        TransformDefinitionId: v.string(),
        TransformDefinition: v.optional(
          v.partial(
            v.object({
              Active: v.pipe(v.boolean(), v.description("The transform definitions' active")),
              ContentType: v.pipe(
                v.string(),
                v.description("The transform definitions' content type"),
              ),
              Definition: v.pipe(
                v.string(),
                v.description("The transform definitions' definition"),
              ),
              DefinitionType: v.pipe(
                v.string(),
                v.description("The transform definitions' definition type"),
              ),
              Readonly: v.pipe(v.boolean(), v.description("The transform definitions' readonly")),
              SupportedReports: v.pipe(
                v.string(),
                v.description("The transform definitions' supported reports"),
              ),
              TaxYear: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description("The transform definitions' tax year"),
              ),
              Title: v.pipe(v.string(), v.description("The transform definitions' title")),
              Version: v.pipe(v.string(), v.description("The transform definitions' version")),
            }),
          ),
        ),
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
    .input(v.object({ TransformDefinitionId: v.string() })),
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
    .input(v.object({ UserId: v.string() }))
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
    .input(v.object({ UserId: v.string() }))
    .output(UserSchema),
  deleteUserUserId: oc
    .route({
      method: 'DELETE',
      path: '/User/{UserId}',
      tags: ['User'],
      summary: 'Deletes the user object',
      description: 'Deletes the user object from the application',
    })
    .input(v.object({ UserId: v.string() })),
  patchUserUserId: oc
    .route({
      method: 'PATCH',
      path: '/User/{UserId}',
      tags: ['User'],
      summary: 'Patch user object',
      description: 'Patch the user object at the specified resource location',
      successDescription: 'The user object.',
    })
    .input(v.object({ UserId: v.string() }))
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
    .input(v.object({ UserId: v.string() }))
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
    .input(v.object({ UserId: v.string(), TagId: v.string() }))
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
    .input(v.object({ UserId: v.string(), TagId: v.string() }))
    .output(TagSchema),
  deleteUserUserIdTagTagId: oc
    .route({
      method: 'DELETE',
      path: '/User/{UserId}/Tag/{TagId}',
      tags: ['Tagging', 'User'],
      summary: 'Delete user tag',
      description: 'Deletes a tag from the user',
    })
    .input(v.object({ UserId: v.string(), TagId: v.string() })),
  getUserUserIdTags: oc
    .route({
      method: 'GET',
      path: '/User/{UserId}/Tags',
      tags: ['Tagging', 'User'],
      summary: 'Get tags from user',
      description: 'Gets all tags from the user',
      successDescription: 'The link collection object.',
    })
    .input(v.object({ UserId: v.string() }))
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
    .input(v.object({ TagId: v.string() }))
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
