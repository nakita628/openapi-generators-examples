import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AddClientSecretSchema,
  ClientCredentialsResponseSchema,
  CompanyCodesSchema,
  CustomFieldDefinitionSchema,
  DirectDepositSchema,
  EarningSchema,
  EmployeeIdResponseSchema,
  EmployeeInfoSchema,
  EmployeeSchema,
  LocalTaxSchema,
  PayStatementDetailsSchema,
  PayStatementSummarySchema,
  SensitiveDataSchema,
  TrackingNumberResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2CompaniesCompanyIdCodesCodeResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, codeResource: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CompanyCodesSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CompaniesCompanyIdCustomfieldsCategory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, category: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CustomFieldDefinitionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CompaniesCompanyIdEmployees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          additionalDirectDeposit: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  accountNumber: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Account number, entered without special characters and spaces. <br  />Max length: 17<br />',
                    }),
                  ),
                  accountType: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1<br />',
                    }),
                  ),
                  amount: Schema.optionalKey(
                    Schema.NullOr(Schema.Number).annotate({
                      description:
                        'Amount value to be deposited to the account.<br  />Decimal (12,2)<br />',
                    }),
                  ),
                  amountType: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Amount type to indicate the context of the amount. Common values are *F* (FLAT), *F-* (Net Minus), *P* (Percent). <br  /> Max length: 5<br />',
                    }),
                  ),
                  blockSpecial: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description:
                        'Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br />',
                    }),
                  ),
                  isSkipPreNote: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description: 'Indicates if account will not pre-note.<br />',
                    }),
                  ),
                  nameOnAccount: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        "Name on the bank account. Defaults to employee's name. <br  />Max length: 30<br />",
                    }),
                  ),
                  preNoteDate: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
                    }),
                  ),
                  routingNumber: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9<br />',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'accountNumber',
                        'accountType',
                        'amount',
                        'amountType',
                        'blockSpecial',
                        'isSkipPreNote',
                        'nameOnAccount',
                        'preNoteDate',
                        'routingNumber',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'The additional direct deposit model' }),
            )
              .check(Schema.isMaxLength(19))
              .annotate({
                description:
                  'Add up to 19 direct deposit accounts in addition to the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay and replace with information provided on the request. GET API will not return direct deposit data.',
              }),
          ),
          additionalRate: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  changeReason: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Not required. If populated, must match one of the system coded values available in the Additional Rates Change Reason drop down.<br />',
                    }),
                  ),
                  costCenter1: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 1 drop down. This cell must be in a text format.<br />',
                    }),
                  ),
                  costCenter2: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 2 drop down. This cell must be in a text format.<br />',
                    }),
                  ),
                  costCenter3: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 3 drop down. This cell must be in a text format.<br />',
                    }),
                  ),
                  effectiveDate: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Required. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
                    }),
                  ),
                  endCheckDate: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Not required. Must match one of the system coded check dates available in the Additional Rates End Check Date drop down. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
                    }),
                  ),
                  job: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Not required. If populated, must match one of the system coded values available in the Additional Rates Job drop down.<br />',
                    }),
                  ),
                  rate: Schema.optionalKey(
                    Schema.NullOr(Schema.Number).annotate({
                      description:
                        'Required. Enter dollar amount that corresponds to the Per selection.<br />',
                    }),
                  ),
                  rateCode: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Required. If populated, must match one of the system coded values available in the Additional Rates Rate Code drop down.<br />',
                    }),
                  ),
                  rateNotes: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Not required.<br  />Max length: 4000<br />',
                    }),
                  ),
                  ratePer: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Required. Valid values are HOUR or WEEK.<br />',
                    }),
                  ),
                  shift: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Not required. If populated, must match one of the system coded values available in the Additional Rates Shift drop down.<br />',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'changeReason',
                        'costCenter1',
                        'costCenter2',
                        'costCenter3',
                        'effectiveDate',
                        'endCheckDate',
                        'job',
                        'rate',
                        'rateCode',
                        'rateNotes',
                        'ratePer',
                        'shift',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'The additional pay rate model' }),
            ).annotate({ description: 'Add Additional Rates.' }),
          ),
          benefitSetup: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                benefitClass: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Benefit Class code. Values are configured in Web Pay Company > Setup > Benefits > Classes.<br  />Max length: 30',
                  }),
                ),
                benefitClassEffectiveDate: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Date when Benefit Class takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  }),
                ),
                benefitSalary: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description: 'Salary used to configure benefits.<br  />Decimal(12,2)',
                  }),
                ),
                benefitSalaryEffectiveDate: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Date when Benefit Salary takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  }),
                ),
                doNotApplyAdministrativePeriod: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description:
                      'Applicable only for HR Enhanced clients and Benefit Classes with ACA Employment Type of Full Time.',
                  }),
                ),
                isMeasureAcaEligibility: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description:
                      'Only valid for HR Enhanced clients and Benefit Classes that are ACA Employment Type of Full Time.',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'benefitClass',
                      'benefitClassEffectiveDate',
                      'benefitSalary',
                      'benefitSalaryEffectiveDate',
                      'doNotApplyAdministrativePeriod',
                      'isMeasureAcaEligibility',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  ' Add or update setup values used for employee benefits integration, insurance plan settings, and ACA reporting.',
              }),
          ),
          birthDate: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Employee birthdate. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
            }),
          ),
          coEmpCode: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Unique idenifier for SSO.<br  />Max length: 20',
            }),
          ),
          companyFEIN: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Company FEIN as defined in Web Pay, applicable with GET requests only.<br  /> Max length: 20',
            }),
          ),
          companyName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Company name as defined in Web Pay, applicable with GET requests only.<br  /> Max length: 50',
            }),
          ),
          currency: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Employee is paid in this currency. <br  />Max length: 30',
            }),
          ),
          customBooleanFields: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  category: Schema.Literal('PayrollAndHR').annotate({
                    description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
                  }),
                  label: Schema.NullOr(Schema.String).annotate({
                    description:
                      'The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
                  }),
                  value: Schema.NullOr(Schema.Boolean).annotate({
                    description: 'The custom boolean field value.',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['category', 'label', 'value'].includes(key)),
                  ),
                )
                .annotate({ description: '' }),
            )
              .check(Schema.isMaxLength(8))
              .annotate({ description: 'Up to 8 custom fields of boolean (checkbox) type value.' }),
          ),
          customDateFields: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  category: Schema.Literal('PayrollAndHR').annotate({
                    description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
                  }),
                  label: Schema.NullOr(Schema.String).annotate({
                    description:
                      'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
                  }),
                  value: Schema.NullOr(Schema.String).annotate({
                    description:
                      'The custom date field value.  Common formats include MM-DD-CCYY, CCYY-MM-DD.',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['category', 'label', 'value'].includes(key)),
                  ),
                )
                .annotate({ description: '' }),
            )
              .check(Schema.isMaxLength(8))
              .annotate({ description: 'Up to 8 custom fields of the date type value.' }),
          ),
          customDropDownFields: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  category: Schema.Literal('PayrollAndHR').annotate({
                    description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
                  }),
                  label: Schema.NullOr(Schema.String).annotate({
                    description:
                      'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
                  }),
                  value: Schema.NullOr(Schema.String).annotate({
                    description:
                      'The custom dropdown field value.  Values are configured in Web Pay Company > Setup > List Values > Lookup Values > Custom Fields: PayrollAndHR.  Max length: 10.',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['category', 'label', 'value'].includes(key)),
                  ),
                )
                .annotate({ description: '' }),
            )
              .check(Schema.isMaxLength(8))
              .annotate({ description: 'Up to 8 custom fields of the dropdown type value.' }),
          ),
          customNumberFields: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  category: Schema.Literal('PayrollAndHR').annotate({
                    description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
                  }),
                  label: Schema.NullOr(Schema.String).annotate({
                    description:
                      'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
                  }),
                  value: Schema.NullOr(Schema.Number).annotate({
                    description: 'The custom number field value.  Decimal (18,6).',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['category', 'label', 'value'].includes(key)),
                  ),
                )
                .annotate({ description: '' }),
            )
              .check(Schema.isMaxLength(8))
              .annotate({ description: 'Up to 8 custom fields of numeric type value.' }),
          ),
          customTextFields: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  category: Schema.Literal('PayrollAndHR').annotate({
                    description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
                  }),
                  label: Schema.NullOr(Schema.String).annotate({
                    description:
                      'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
                  }),
                  value: Schema.NullOr(Schema.String).annotate({
                    description: 'The custom text field value.  Max length: 255.',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['category', 'label', 'value'].includes(key)),
                  ),
                )
                .annotate({ description: '' }),
            )
              .check(Schema.isMaxLength(8))
              .annotate({ description: 'Up to 8 custom fields of text type value.' }),
          ),
          departmentPosition: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                changeReason: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee department/position change reason. Must match Company setup. <br  />Max length: 15',
                  }),
                ),
                clockBadgeNumber: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee clock badge number. Defaults to employeeId. <br  />Max length: 10',
                  }),
                ),
                costCenter1: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
                  }),
                ),
                costCenter2: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
                  }),
                ),
                costCenter3: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
                  }),
                ),
                effectiveDate: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'The date the position takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  }),
                ),
                employeeType: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee current employment type. Common values *RFT (Regular Full Time), RPT (Regular Part Time), SNL (Seasonal), TFT (Temporary Full Time), TPT (Temporary Part Time)*. <br  />Max length: 10',
                  }),
                ),
                equalEmploymentOpportunityClass: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Values are configured in Company > Setup > HR > EEO Classes.<br  /> Max length: 10',
                  }),
                ),
                isMinimumWageExempt: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description: 'Indicates if employee is exempt from minimum wage.',
                  }),
                ),
                isOvertimeExempt: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description: 'Indicates if employee is exempt from overtime.',
                  }),
                ),
                isSupervisorReviewer: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description: 'Indicates if employee is a supervisor or reviewer.',
                  }),
                ),
                isUnionDuesCollected: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description: 'Indicates if union dues are collected.',
                  }),
                ),
                isUnionInitiationCollected: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description: 'Indicates if initiations fees are collected.',
                  }),
                ),
                jobTitle: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Employee current job title. <br  />Max length: 50',
                  }),
                ),
                payGroup: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee pay group. Must match Company setup. <br  /> Max length: 20',
                  }),
                ),
                positionCode: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee position code. Must match Company setup.<br  />Max length: 20',
                  }),
                ),
                reviewerCompanyNumber: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Company number of reviewer.<br />Max length: 9',
                  }),
                ),
                reviewerEmployeeId: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Employee id of the reviewer.<br />Max length: 10',
                  }),
                ),
                shift: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Employee work shift.<br  />Max length: 255',
                  }),
                ),
                supervisorCompanyNumber: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      "Supervisor's company number. Defaults to employee company number.<br  />Max length: 9",
                  }),
                ),
                supervisorEmployeeId: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'EmployeeId of the supervisor. <br  />Max length: 10',
                  }),
                ),
                tipped: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Indicates if employee receives tips.',
                  }),
                ),
                unionAffiliationDate: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee union affiliation effective date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  }),
                ),
                unionCode: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee union code. Must match Company setup. <br  />Max length: 10',
                  }),
                ),
                unionPosition: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee union position. Must match Company setup. <br  />Max length: 30',
                  }),
                ),
                workersCompensation: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee worker compensation code. Must match Company setup.<br  /> Max length: 10',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'changeReason',
                      'clockBadgeNumber',
                      'costCenter1',
                      'costCenter2',
                      'costCenter3',
                      'effectiveDate',
                      'employeeType',
                      'equalEmploymentOpportunityClass',
                      'isMinimumWageExempt',
                      'isOvertimeExempt',
                      'isSupervisorReviewer',
                      'isUnionDuesCollected',
                      'isUnionInitiationCollected',
                      'jobTitle',
                      'payGroup',
                      'positionCode',
                      'reviewerCompanyNumber',
                      'reviewerEmployeeId',
                      'shift',
                      'supervisorCompanyNumber',
                      'supervisorEmployeeId',
                      'tipped',
                      'unionAffiliationDate',
                      'unionCode',
                      'unionPosition',
                      'workersCompensation',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Add or update home department cost center, position, supervisor, reviewer, employment type, EEO class, pay settings, and union information.',
              }),
          ),
          disabilityDescription: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Indicates if employee has disability status.',
            }),
          ),
          emergencyContacts: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  address1: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: '1st address line.' }),
                  ),
                  address2: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: '2nd address line.' }),
                  ),
                  city: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: 'City.' }),
                  ),
                  country: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: 'County.' }),
                  ),
                  county: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Country.  Must be a valid 3 character country code.  Common values are *USA* (United States), *CAN* (Canada).',
                    }),
                  ),
                  email: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Contact email.  Must be valid email address format.',
                    }),
                  ),
                  firstName: Schema.NullOr(Schema.String).annotate({
                    description: 'Required. Contact first name. <br  />Max length: 40',
                  }),
                  homePhone: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Contact Home Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
                    }),
                  ),
                  lastName: Schema.NullOr(Schema.String).annotate({
                    description: 'Required. Contact last name. <br  />Max length: 40',
                  }),
                  mobilePhone: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Contact Mobile Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
                    }),
                  ),
                  notes: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Notes. <br  />Max length: 1000',
                    }),
                  ),
                  pager: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Contact Pager.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
                    }),
                  ),
                  primaryPhone: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Required. Contact primary phone type.  Must match Company setup.  Valid  values are H (Home), M (Mobile), P (Pager), W (Work)',
                    }),
                  ),
                  priority: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Required. Contact priority. Valid values are *P* (Primary) or *S* (Secondary).',
                    }),
                  ),
                  relationship: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Required. Contact relationship.  Must match Company setup.  Common values are Spouse, Mother, Father.',
                    }),
                  ),
                  state: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'State or Province.  If U.S. address, must be valid 2 character state code.  Common values are *IL* (Illinois), *CA* (California).',
                    }),
                  ),
                  syncEmployeeInfo: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Valid values are *true* or *false*.' }),
                  ),
                  workExtension: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: 'Work Extension.' }),
                  ),
                  workPhone: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Contact Work Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
                    }),
                  ),
                  zip: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Postal code.  If U.S. address, must be a valid zip code.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'address1',
                        'address2',
                        'city',
                        'country',
                        'county',
                        'email',
                        'firstName',
                        'homePhone',
                        'lastName',
                        'mobilePhone',
                        'notes',
                        'pager',
                        'primaryPhone',
                        'priority',
                        'relationship',
                        'state',
                        'syncEmployeeInfo',
                        'workExtension',
                        'workPhone',
                        'zip',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'The emergency contact model' }),
            ).annotate({ description: 'Add or update Emergency Contacts.' }),
          ),
          employeeId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Leave blank to have Web Pay automatically assign the next available employee ID.<br  />Max length: 9',
            }),
          ),
          ethnicity: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Employee ethnicity.<br  /> Max length: 10',
            }),
          ),
          federalTax: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                amount: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description: 'Tax amount. <br  />Decimal (12,2)',
                  }),
                ),
                deductionsAmount: Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
                  }),
                ),
                dependentsAmount: Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
                  }),
                ),
                exemptions: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description: 'Federal tax exemptions value. <br  />Decimal (12,2)',
                  }),
                ),
                filingStatus: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee federal filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
                  }),
                ),
                higherRate: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
                  }),
                ),
                otherIncomeAmount: Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
                  }),
                ),
                percentage: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description: 'Tax percentage. <br  />Decimal (12,2)',
                  }),
                ),
                taxCalculationCode: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
                  }),
                ),
                w4FormYear: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The federal W4 form year <br  />Integer',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'amount',
                      'deductionsAmount',
                      'dependentsAmount',
                      'exemptions',
                      'filingStatus',
                      'higherRate',
                      'otherIncomeAmount',
                      'percentage',
                      'taxCalculationCode',
                      'w4FormYear',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Add or update federal tax amount type (taxCalculationCode), amount or percentage, filing status, and exemptions.',
              }),
          ),
          firstName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Employee first name. <br  />Max length: 40',
            }),
          ),
          gender: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Employee gender. Common values *M* (Male), *F* (Female). <br  />Max length: 1',
            }),
          ),
          homeAddress: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                address1: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: '1st address line.<br  /> Max length: 40',
                  }),
                ),
                address2: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: '2nd address line. <br  /> Max length: 40',
                  }),
                ),
                city: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'City.<br  /> Max length: 40',
                  }),
                ),
                country: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Country.<br  /> Max length: 30',
                  }),
                ),
                county: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'County.<br  /> Max length: 30',
                  }),
                ),
                emailAddress: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Email. <br  />Max length: 50',
                  }),
                ),
                mobilePhone: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Mobile phone number.<br  /> Max length: 20',
                  }),
                ),
                phone: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Phone number.<br  /> Max length: 20',
                  }),
                ),
                postalCode: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Postal code.<br  /> Max length: 10',
                  }),
                ),
                state: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'State or province.<br  /> Max length: 2',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'address1',
                      'address2',
                      'city',
                      'country',
                      'county',
                      'emailAddress',
                      'mobilePhone',
                      'phone',
                      'postalCode',
                      'state',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  "Add or update employee's home address, personal phone numbers, and personal email.",
              }),
          ),
          isHighlyCompensated: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if employee meets the highly compensated employee criteria.',
            }),
          ),
          isSmoker: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates if employee is a smoker.' }),
          ),
          lastName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Employee last name. <br  />Max length: 40',
            }),
          ),
          localTax: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  exemptions: Schema.optionalKey(
                    Schema.NullOr(Schema.Number).annotate({
                      description: 'Local tax exemptions value.<br  />Decimal (12,2)',
                    }),
                  ),
                  exemptions2: Schema.optionalKey(
                    Schema.NullOr(Schema.Number).annotate({
                      description: 'Local tax exemptions 2 value.<br  />Decimal (12,2)',
                    }),
                  ),
                  filingStatus: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Employee local tax filing status. Must match specific local tax setup. <br  /> Max length: 50',
                    }),
                  ),
                  residentPSD: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Resident PSD (political subdivision code) applicable in PA. Must match Company setup.<br  /> Max length: 9',
                    }),
                  ),
                  taxCode: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Local tax code.<br  />Max length: 50',
                    }),
                  ),
                  workPSD: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Work location PSD. Must match Company setup. <br  /> Max length: 9',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'exemptions',
                        'exemptions2',
                        'filingStatus',
                        'residentPSD',
                        'taxCode',
                        'workPSD',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'The Local Tax model' }),
            )
              .check(Schema.isMaxLength(5))
              .annotate({
                description:
                  'Add, update, or delete local tax code, filing status, and exemptions including  PA-PSD taxes.',
              }),
          ),
          mainDirectDeposit: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                accountNumber: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Account number, entered without special characters and spaces. <br  />Max length: 17',
                  }),
                ),
                accountType: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1',
                  }),
                ),
                blockSpecial: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description:
                      'Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br />',
                  }),
                ),
                isSkipPreNote: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description: 'Indicates if account will not pre-note.',
                  }),
                ),
                nameOnAccount: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      "Name on the bank account. Defaults to employee's name. <br  />Max length: 30<br />",
                  }),
                ),
                preNoteDate: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  }),
                ),
                routingNumber: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'accountNumber',
                      'accountType',
                      'blockSpecial',
                      'isSkipPreNote',
                      'nameOnAccount',
                      'preNoteDate',
                      'routingNumber',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Add the main direct deposit account. After deposits are made to any additional direct deposit accounts, the remaining net check is deposited in the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay and replace with what is provided on the request. GET API will not return direct deposit data.',
              }),
          ),
          maritalStatus: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Employee marital status. Common values *D (Divorced), M (Married), S (Single), W (Widowed)*. <br  />Max length: 10',
            }),
          ),
          middleName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Employee middle name.<br  /> Max length: 20',
            }),
          ),
          nonPrimaryStateTax: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                amount: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description: 'State tax code.<br  /> Max length: 50',
                  }),
                ),
                deductionsAmount: Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
                  }),
                ),
                dependentsAmount: Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
                  }),
                ),
                exemptions: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description: 'State tax exemptions value.<br  />Decimal (12,2)',
                  }),
                ),
                exemptions2: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description: 'State tax exemptions 2 value.<br  />Decimal (12,2)',
                  }),
                ),
                filingStatus: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
                  }),
                ),
                higherRate: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
                  }),
                ),
                otherIncomeAmount: Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
                  }),
                ),
                percentage: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description: 'State Tax percentage. <br  />Decimal (12,2)',
                  }),
                ),
                reciprocityCode: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Non-primary state tax reciprocity code.<br  /> Max length: 50',
                  }),
                ),
                specialCheckCalc: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
                  }),
                ),
                taxCalculationCode: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
                  }),
                ),
                taxCode: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'State tax code.<br  /> Max length: 50',
                  }),
                ),
                w4FormYear: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The state W4 form year <br  />Integer',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'amount',
                      'deductionsAmount',
                      'dependentsAmount',
                      'exemptions',
                      'exemptions2',
                      'filingStatus',
                      'higherRate',
                      'otherIncomeAmount',
                      'percentage',
                      'reciprocityCode',
                      'specialCheckCalc',
                      'taxCalculationCode',
                      'taxCode',
                      'w4FormYear',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Add or update non-primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, supplemental check (specialCheckCalc), and reciprocity code information.',
              }),
          ),
          ownerPercent: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description:
                "Percentage of employee's ownership in the company, entered as a whole number. <br  /> Decimal (12,2)",
            }),
          ),
          preferredName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Employee preferred display name.<br  /> Max length: 20',
            }),
          ),
          primaryPayRate: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                annualSalary: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description: 'Employee annual salary.<br />Decimal (12,6)',
                  }),
                ),
                baseRate: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description:
                      'Employee base rate, used for Hourly employees. <br  />Decimal (12,6)',
                  }),
                ),
                beginCheckDate: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'The date of the first check on which the new pay rate will appear. This value is only applicable when updating an existing employee. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  }),
                ),
                changeReason: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Pay rate change reason.<br  /> Max length: 30',
                  }),
                ),
                defaultHours: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description:
                      'Employee default hours consistently worked. If autoPayType is set to D, employee will be paid hourly base rate for the defaultHours. <br  />Decimal (12,2)',
                  }),
                ),
                effectiveDate: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      "The date the employee's pay rate takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.",
                  }),
                ),
                isAutoPay: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description:
                      'If set to *True*, employee will be paid automatically using deafultHours.',
                  }),
                ),
                payFrequency: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee current pay frequency. Common values are *A (Annual), B (Bi-Weekly), D (Daily), M (Monthly), S (Semi-Monthly), Q (Quarterly), W (Weekly)*. <br  />Max length: 5',
                  }),
                ),
                payGrade: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee pay grade. Must match Company setup. <br  /> Max length: 10',
                  }),
                ),
                payRateNote: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Pay rate notes regarding employee.<br  /> Max length: 250',
                  }),
                ),
                payType: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee pay type (rate code). Valid values are *Hourly* or *Salary*. <br  />Max length: 10',
                  }),
                ),
                ratePer: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee base rate frequency used with payType Hourly. Common values are *Hour, Week*. Default is Hour. <br  />Max length: 10',
                  }),
                ),
                salary: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description:
                      'Employee gross salary per pay period used with payType Salary.<br  />Decimal (12,6)',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'annualSalary',
                      'baseRate',
                      'beginCheckDate',
                      'changeReason',
                      'defaultHours',
                      'effectiveDate',
                      'isAutoPay',
                      'payFrequency',
                      'payGrade',
                      'payRateNote',
                      'payType',
                      'ratePer',
                      'salary',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Add or update hourly or salary pay rate, effective date, and pay frequency.',
              }),
          ),
          primaryStateTax: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                amount: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description: 'State tax code.<br  /> Max length: 50',
                  }),
                ),
                deductionsAmount: Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
                  }),
                ),
                dependentsAmount: Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
                  }),
                ),
                exemptions: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description: 'State tax exemptions value.<br  />Decimal (12,2)',
                  }),
                ),
                exemptions2: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description: 'State tax exemptions 2 value.<br  />Decimal (12,2)',
                  }),
                ),
                filingStatus: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
                  }),
                ),
                higherRate: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
                  }),
                ),
                otherIncomeAmount: Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
                  }),
                ),
                percentage: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description: 'State Tax percentage. <br  />Decimal (12,2)',
                  }),
                ),
                specialCheckCalc: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
                  }),
                ),
                taxCalculationCode: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
                  }),
                ),
                taxCode: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'State tax code.<br  /> Max length: 50',
                  }),
                ),
                w4FormYear: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The state W4 form year <br  />Integer',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'amount',
                      'deductionsAmount',
                      'dependentsAmount',
                      'exemptions',
                      'exemptions2',
                      'filingStatus',
                      'higherRate',
                      'otherIncomeAmount',
                      'percentage',
                      'specialCheckCalc',
                      'taxCalculationCode',
                      'taxCode',
                      'w4FormYear',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Add or update primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, and supplemental check (specialCheckCalc) information. Only one primary state is allowed. Sending an updated primary state will replace the current primary state.',
              }),
          ),
          priorLastName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Prior last name if applicable.<br  />Max length: 40',
            }),
          ),
          salutation: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Employee preferred salutation. <br  />Max length: 10',
            }),
          ),
          ssn: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Employee social security number. Leave it blank if valid social security number not available. <br  />Max length: 11',
            }),
          ),
          status: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                adjustedSeniorityDate: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Adjusted seniority date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  }),
                ),
                changeReason: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee status change reason. Must match Company setup.<br  /> Max length: 15',
                  }),
                ),
                effectiveDate: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  }),
                ),
                employeeStatus: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee current work status. Common values are *A* (Active), *L* (Leave of Absence), *T* (Terminated). <br  />Max length: 20',
                  }),
                ),
                hireDate: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee hired date. Updates to hire date are not allowed and will be ignored. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  }),
                ),
                isEligibleForRehire: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description: 'Indicates if employee eligible for rehire.',
                  }),
                ),
                reHireDate: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Rehire date if employee is rehired.  Updates to re-hire date are not allowed and will be ignored. Common formats are *MM-DD-CCYY, CCYY-MM-DD*.',
                  }),
                ),
                statusType: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'The Status Type associated with the Employee Status code. Each Employee Status  code for a company is assigned to one of the Status Type values of  A (Active), L (Leave of Absence), T (Terminated).',
                  }),
                ),
                terminationDate: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee termination date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'adjustedSeniorityDate',
                      'changeReason',
                      'effectiveDate',
                      'employeeStatus',
                      'hireDate',
                      'isEligibleForRehire',
                      'reHireDate',
                      'statusType',
                      'terminationDate',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Add or update employee status, change reason, effective date, and adjusted seniority date. Note that companies that are still in Implementation cannot hire future employees.',
              }),
          ),
          suffix: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Employee name suffix. Common values are *Jr, Sr, II*.<br  />Max length: 30',
            }),
          ),
          taxSetup: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                fitwExemptNotes: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Notes for FITW exemption.<br  /> Max length: 250',
                  }),
                ),
                fitwExemptReason: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Reason code for FITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
                  }),
                ),
                futaExemptNotes: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Notes for FUTA exemption.<br  /> Max length: 250',
                  }),
                ),
                futaExemptReason: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Reason code for FUTA exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br  /> Max length: 30',
                  }),
                ),
                isEmployee943: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates if employee in agriculture or farming.',
                  }),
                ),
                isPension: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates if employee is eligible for pension.',
                  }),
                ),
                isStatutory: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Indicates if employee is statutory.' }),
                ),
                medExemptNotes: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Notes for Medicare exemption.<br  /> Max length: 250',
                  }),
                ),
                medExemptReason: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Reason code for Medicare exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br  /> Max length: 30',
                  }),
                ),
                sitwExemptNotes: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Notes for SITW exemption.<br  /> Max length: 250',
                  }),
                ),
                sitwExemptReason: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Reason code for SITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
                  }),
                ),
                ssExemptNotes: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Notes for Social Security exemption.<br  /> Max length: 250',
                  }),
                ),
                ssExemptReason: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Reason code for Social Security exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
                  }),
                ),
                suiExemptNotes: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Notes for SUI exemption.<br  /> Max length: 250',
                  }),
                ),
                suiExemptReason: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Reason code for SUI exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
                  }),
                ),
                suiState: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee SUI (State Unemployment Insurance) state. <br  />Max length: 2',
                  }),
                ),
                taxDistributionCode1099R: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee 1099R distribution code. Common values are *7* (Normal Distribution), *F* (Charitable Gift Annuity). <br  />Max length: 1',
                  }),
                ),
                taxForm: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee tax form for reporting income. Valid values are *W2, 1099M, 1099R*. Default is W2. <br  />Max length: 15',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'fitwExemptNotes',
                      'fitwExemptReason',
                      'futaExemptNotes',
                      'futaExemptReason',
                      'isEmployee943',
                      'isPension',
                      'isStatutory',
                      'medExemptNotes',
                      'medExemptReason',
                      'sitwExemptNotes',
                      'sitwExemptReason',
                      'ssExemptNotes',
                      'ssExemptReason',
                      'suiExemptNotes',
                      'suiExemptReason',
                      'suiState',
                      'taxDistributionCode1099R',
                      'taxForm',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Add tax form, 1099 exempt reasons and notes, and 943 agricultural employee information. Once the employee receives wages, this information cannot be updated. Add or update SUI tax state, retirement plan, and statutory information.',
              }),
          ),
          veteranDescription: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Indicates if employee is a veteran.',
            }),
          ),
          webTime: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                badgeNumber: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Badge number usually issued for time and attendance system use. <br  />Max length: 50',
                  }),
                ),
                chargeRate: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description:
                      'Rate to be charged to third party for time worked by the employee. It is most commonly referenced in the Cost Center Charge, Cost Center Charge vs. Cost Reports, and the Customer Invoice time and attendance reports. <br  />Decimal (12,2)',
                  }),
                ),
                isTimeLaborEnabled: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description:
                      'If set to true, changes to employee data will be reflected in Web Time.',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['badgeNumber', 'chargeRate', 'isTimeLaborEnabled'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Add or update Web Time badge number and charge rate and synchronize Web Pay and Web Time employee data.',
              }),
          ),
          workAddress: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                address1: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: '1st address line.<br  /> Max length: 40',
                  }),
                ),
                address2: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: '2nd address line. <br  /> Max length: 40',
                  }),
                ),
                city: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'City.<br  /> Max length: 40',
                  }),
                ),
                country: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Country.<br  /> Max length: 30',
                  }),
                ),
                county: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'County.<br  /> Max length: 30',
                  }),
                ),
                emailAddress: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Email. <br  />Max length: 50',
                  }),
                ),
                location: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Work Location name. <br />Max length: 50',
                  }),
                ),
                mailStop: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Employee mail stop.<br  /> Max length: 10',
                  }),
                ),
                mobilePhone: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Mobile phone number.<br  /> Max length: 20',
                  }),
                ),
                pager: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Employee pager number.<br  /> Max length: 20',
                  }),
                ),
                phone: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Phone number.<br  /> Max length: 20',
                  }),
                ),
                phoneExtension: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Phone number extension.<br  /> Max length: 10',
                  }),
                ),
                postalCode: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Postal code.<br  /> Max length: 10',
                  }),
                ),
                state: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'State or province.<br  /> Max length: 2',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'address1',
                      'address2',
                      'city',
                      'country',
                      'county',
                      'emailAddress',
                      'location',
                      'mailStop',
                      'mobilePhone',
                      'pager',
                      'phone',
                      'phoneExtension',
                      'postalCode',
                      'state',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  "Add or update employee's work address, phone numbers, and email. Work Location drop down field is not included.",
              }),
          ),
          workEligibility: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                alienOrAdmissionDocumentNumber: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      "Employee USCIS or Admission Number. <br  /> Must be 7-10 characters and may begin with an 'A'",
                  }),
                ),
                attestedDate: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'The date the I-9 Verification form was attested by Employer or Authorized representative. Common formats are *MM-DD-CCYY, CCYY-MM-DD*.',
                  }),
                ),
                countryOfIssuance: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'If Foreign Passport number is provided, provide its country of issuance. Must match Paylocity setup.<br  /> Max length: 30',
                  }),
                ),
                foreignPassportNumber: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Foreign Passport Number.<br  /> Max length: 50',
                  }),
                ),
                i94AdmissionNumber: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Form I-94 admission number.<br  /> Must be 11 numeric characters',
                  }),
                ),
                i9DateVerified: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  }),
                ),
                i9Notes: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: "Notes regarding employee's i9.<br  /> Max length: 4000",
                  }),
                ),
                isI9Verified: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description: 'Indicates if employee I9 is verified.',
                  }),
                ),
                isSsnVerified: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description: 'Indicates if employee SSN is verified.',
                  }),
                ),
                ssnDateVerified: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'The date of employer verification of employee SSN. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  }),
                ),
                ssnNotes: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: "Notes regarding employee's SSN.<br  /> Max length: 4000",
                  }),
                ),
                visaType: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee Visa type. Must match one of the system coded values.<br  /> Max length: 100',
                  }),
                ),
                workAuthorization: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee work authorization. Must match one of the system coded values.<br  /> Max length: 100',
                  }),
                ),
                workUntil: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'End date of employee work eligibility.  Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'alienOrAdmissionDocumentNumber',
                      'attestedDate',
                      'countryOfIssuance',
                      'foreignPassportNumber',
                      'i94AdmissionNumber',
                      'i9DateVerified',
                      'i9Notes',
                      'isI9Verified',
                      'isSsnVerified',
                      'ssnDateVerified',
                      'ssnNotes',
                      'visaType',
                      'workAuthorization',
                      'workUntil',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({ description: 'Add or update I-9 work authorization information.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CompaniesCompanyIdEmployees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagenumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          includetotalcount: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EmployeeInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CompaniesCompanyIdEmployeesEmployeeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CompaniesCompanyIdEmployeesEmployeeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          employeeId: Schema.String,
          additionalDirectDeposit: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  accountNumber: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Account number, entered without special characters and spaces. <br  />Max length: 17<br />',
                    }),
                  ),
                  accountType: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1<br />',
                    }),
                  ),
                  amount: Schema.optionalKey(
                    Schema.NullOr(Schema.Number).annotate({
                      description:
                        'Amount value to be deposited to the account.<br  />Decimal (12,2)<br />',
                    }),
                  ),
                  amountType: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Amount type to indicate the context of the amount. Common values are *F* (FLAT), *F-* (Net Minus), *P* (Percent). <br  /> Max length: 5<br />',
                    }),
                  ),
                  blockSpecial: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description:
                        'Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br />',
                    }),
                  ),
                  isSkipPreNote: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description: 'Indicates if account will not pre-note.<br />',
                    }),
                  ),
                  nameOnAccount: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        "Name on the bank account. Defaults to employee's name. <br  />Max length: 30<br />",
                    }),
                  ),
                  preNoteDate: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
                    }),
                  ),
                  routingNumber: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9<br />',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'accountNumber',
                        'accountType',
                        'amount',
                        'amountType',
                        'blockSpecial',
                        'isSkipPreNote',
                        'nameOnAccount',
                        'preNoteDate',
                        'routingNumber',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'The additional direct deposit model' }),
            )
              .check(Schema.isMaxLength(19))
              .annotate({
                description:
                  'Add up to 19 direct deposit accounts in addition to the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay and replace with information provided on the request. GET API will not return direct deposit data.',
              }),
          ),
          additionalRate: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  changeReason: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Not required. If populated, must match one of the system coded values available in the Additional Rates Change Reason drop down.<br />',
                    }),
                  ),
                  costCenter1: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 1 drop down. This cell must be in a text format.<br />',
                    }),
                  ),
                  costCenter2: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 2 drop down. This cell must be in a text format.<br />',
                    }),
                  ),
                  costCenter3: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 3 drop down. This cell must be in a text format.<br />',
                    }),
                  ),
                  effectiveDate: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Required. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
                    }),
                  ),
                  endCheckDate: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Not required. Must match one of the system coded check dates available in the Additional Rates End Check Date drop down. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
                    }),
                  ),
                  job: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Not required. If populated, must match one of the system coded values available in the Additional Rates Job drop down.<br />',
                    }),
                  ),
                  rate: Schema.optionalKey(
                    Schema.NullOr(Schema.Number).annotate({
                      description:
                        'Required. Enter dollar amount that corresponds to the Per selection.<br />',
                    }),
                  ),
                  rateCode: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Required. If populated, must match one of the system coded values available in the Additional Rates Rate Code drop down.<br />',
                    }),
                  ),
                  rateNotes: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Not required.<br  />Max length: 4000<br />',
                    }),
                  ),
                  ratePer: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Required. Valid values are HOUR or WEEK.<br />',
                    }),
                  ),
                  shift: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Not required. If populated, must match one of the system coded values available in the Additional Rates Shift drop down.<br />',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'changeReason',
                        'costCenter1',
                        'costCenter2',
                        'costCenter3',
                        'effectiveDate',
                        'endCheckDate',
                        'job',
                        'rate',
                        'rateCode',
                        'rateNotes',
                        'ratePer',
                        'shift',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'The additional pay rate model' }),
            ).annotate({ description: 'Add Additional Rates.' }),
          ),
          benefitSetup: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                benefitClass: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Benefit Class code. Values are configured in Web Pay Company > Setup > Benefits > Classes.<br  />Max length: 30',
                  }),
                ),
                benefitClassEffectiveDate: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Date when Benefit Class takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  }),
                ),
                benefitSalary: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description: 'Salary used to configure benefits.<br  />Decimal(12,2)',
                  }),
                ),
                benefitSalaryEffectiveDate: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Date when Benefit Salary takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  }),
                ),
                doNotApplyAdministrativePeriod: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description:
                      'Applicable only for HR Enhanced clients and Benefit Classes with ACA Employment Type of Full Time.',
                  }),
                ),
                isMeasureAcaEligibility: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description:
                      'Only valid for HR Enhanced clients and Benefit Classes that are ACA Employment Type of Full Time.',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'benefitClass',
                      'benefitClassEffectiveDate',
                      'benefitSalary',
                      'benefitSalaryEffectiveDate',
                      'doNotApplyAdministrativePeriod',
                      'isMeasureAcaEligibility',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  ' Add or update setup values used for employee benefits integration, insurance plan settings, and ACA reporting.',
              }),
          ),
          birthDate: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Employee birthdate. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
            }),
          ),
          coEmpCode: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Unique idenifier for SSO.<br  />Max length: 20',
            }),
          ),
          companyFEIN: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Company FEIN as defined in Web Pay, applicable with GET requests only.<br  /> Max length: 20',
            }),
          ),
          companyName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Company name as defined in Web Pay, applicable with GET requests only.<br  /> Max length: 50',
            }),
          ),
          currency: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Employee is paid in this currency. <br  />Max length: 30',
            }),
          ),
          customBooleanFields: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  category: Schema.Literal('PayrollAndHR').annotate({
                    description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
                  }),
                  label: Schema.NullOr(Schema.String).annotate({
                    description:
                      'The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
                  }),
                  value: Schema.NullOr(Schema.Boolean).annotate({
                    description: 'The custom boolean field value.',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['category', 'label', 'value'].includes(key)),
                  ),
                )
                .annotate({ description: '' }),
            )
              .check(Schema.isMaxLength(8))
              .annotate({ description: 'Up to 8 custom fields of boolean (checkbox) type value.' }),
          ),
          customDateFields: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  category: Schema.Literal('PayrollAndHR').annotate({
                    description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
                  }),
                  label: Schema.NullOr(Schema.String).annotate({
                    description:
                      'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
                  }),
                  value: Schema.NullOr(Schema.String).annotate({
                    description:
                      'The custom date field value.  Common formats include MM-DD-CCYY, CCYY-MM-DD.',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['category', 'label', 'value'].includes(key)),
                  ),
                )
                .annotate({ description: '' }),
            )
              .check(Schema.isMaxLength(8))
              .annotate({ description: 'Up to 8 custom fields of the date type value.' }),
          ),
          customDropDownFields: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  category: Schema.Literal('PayrollAndHR').annotate({
                    description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
                  }),
                  label: Schema.NullOr(Schema.String).annotate({
                    description:
                      'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
                  }),
                  value: Schema.NullOr(Schema.String).annotate({
                    description:
                      'The custom dropdown field value.  Values are configured in Web Pay Company > Setup > List Values > Lookup Values > Custom Fields: PayrollAndHR.  Max length: 10.',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['category', 'label', 'value'].includes(key)),
                  ),
                )
                .annotate({ description: '' }),
            )
              .check(Schema.isMaxLength(8))
              .annotate({ description: 'Up to 8 custom fields of the dropdown type value.' }),
          ),
          customNumberFields: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  category: Schema.Literal('PayrollAndHR').annotate({
                    description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
                  }),
                  label: Schema.NullOr(Schema.String).annotate({
                    description:
                      'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
                  }),
                  value: Schema.NullOr(Schema.Number).annotate({
                    description: 'The custom number field value.  Decimal (18,6).',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['category', 'label', 'value'].includes(key)),
                  ),
                )
                .annotate({ description: '' }),
            )
              .check(Schema.isMaxLength(8))
              .annotate({ description: 'Up to 8 custom fields of numeric type value.' }),
          ),
          customTextFields: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  category: Schema.Literal('PayrollAndHR').annotate({
                    description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
                  }),
                  label: Schema.NullOr(Schema.String).annotate({
                    description:
                      'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
                  }),
                  value: Schema.NullOr(Schema.String).annotate({
                    description: 'The custom text field value.  Max length: 255.',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['category', 'label', 'value'].includes(key)),
                  ),
                )
                .annotate({ description: '' }),
            )
              .check(Schema.isMaxLength(8))
              .annotate({ description: 'Up to 8 custom fields of text type value.' }),
          ),
          departmentPosition: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                changeReason: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee department/position change reason. Must match Company setup. <br  />Max length: 15',
                  }),
                ),
                clockBadgeNumber: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee clock badge number. Defaults to employeeId. <br  />Max length: 10',
                  }),
                ),
                costCenter1: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
                  }),
                ),
                costCenter2: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
                  }),
                ),
                costCenter3: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
                  }),
                ),
                effectiveDate: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'The date the position takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  }),
                ),
                employeeType: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee current employment type. Common values *RFT (Regular Full Time), RPT (Regular Part Time), SNL (Seasonal), TFT (Temporary Full Time), TPT (Temporary Part Time)*. <br  />Max length: 10',
                  }),
                ),
                equalEmploymentOpportunityClass: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Values are configured in Company > Setup > HR > EEO Classes.<br  /> Max length: 10',
                  }),
                ),
                isMinimumWageExempt: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description: 'Indicates if employee is exempt from minimum wage.',
                  }),
                ),
                isOvertimeExempt: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description: 'Indicates if employee is exempt from overtime.',
                  }),
                ),
                isSupervisorReviewer: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description: 'Indicates if employee is a supervisor or reviewer.',
                  }),
                ),
                isUnionDuesCollected: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description: 'Indicates if union dues are collected.',
                  }),
                ),
                isUnionInitiationCollected: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description: 'Indicates if initiations fees are collected.',
                  }),
                ),
                jobTitle: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Employee current job title. <br  />Max length: 50',
                  }),
                ),
                payGroup: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee pay group. Must match Company setup. <br  /> Max length: 20',
                  }),
                ),
                positionCode: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee position code. Must match Company setup.<br  />Max length: 20',
                  }),
                ),
                reviewerCompanyNumber: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Company number of reviewer.<br />Max length: 9',
                  }),
                ),
                reviewerEmployeeId: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Employee id of the reviewer.<br />Max length: 10',
                  }),
                ),
                shift: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Employee work shift.<br  />Max length: 255',
                  }),
                ),
                supervisorCompanyNumber: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      "Supervisor's company number. Defaults to employee company number.<br  />Max length: 9",
                  }),
                ),
                supervisorEmployeeId: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'EmployeeId of the supervisor. <br  />Max length: 10',
                  }),
                ),
                tipped: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Indicates if employee receives tips.',
                  }),
                ),
                unionAffiliationDate: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee union affiliation effective date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  }),
                ),
                unionCode: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee union code. Must match Company setup. <br  />Max length: 10',
                  }),
                ),
                unionPosition: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee union position. Must match Company setup. <br  />Max length: 30',
                  }),
                ),
                workersCompensation: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee worker compensation code. Must match Company setup.<br  /> Max length: 10',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'changeReason',
                      'clockBadgeNumber',
                      'costCenter1',
                      'costCenter2',
                      'costCenter3',
                      'effectiveDate',
                      'employeeType',
                      'equalEmploymentOpportunityClass',
                      'isMinimumWageExempt',
                      'isOvertimeExempt',
                      'isSupervisorReviewer',
                      'isUnionDuesCollected',
                      'isUnionInitiationCollected',
                      'jobTitle',
                      'payGroup',
                      'positionCode',
                      'reviewerCompanyNumber',
                      'reviewerEmployeeId',
                      'shift',
                      'supervisorCompanyNumber',
                      'supervisorEmployeeId',
                      'tipped',
                      'unionAffiliationDate',
                      'unionCode',
                      'unionPosition',
                      'workersCompensation',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Add or update home department cost center, position, supervisor, reviewer, employment type, EEO class, pay settings, and union information.',
              }),
          ),
          disabilityDescription: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Indicates if employee has disability status.',
            }),
          ),
          emergencyContacts: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  address1: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: '1st address line.' }),
                  ),
                  address2: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: '2nd address line.' }),
                  ),
                  city: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: 'City.' }),
                  ),
                  country: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: 'County.' }),
                  ),
                  county: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Country.  Must be a valid 3 character country code.  Common values are *USA* (United States), *CAN* (Canada).',
                    }),
                  ),
                  email: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Contact email.  Must be valid email address format.',
                    }),
                  ),
                  firstName: Schema.NullOr(Schema.String).annotate({
                    description: 'Required. Contact first name. <br  />Max length: 40',
                  }),
                  homePhone: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Contact Home Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
                    }),
                  ),
                  lastName: Schema.NullOr(Schema.String).annotate({
                    description: 'Required. Contact last name. <br  />Max length: 40',
                  }),
                  mobilePhone: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Contact Mobile Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
                    }),
                  ),
                  notes: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Notes. <br  />Max length: 1000',
                    }),
                  ),
                  pager: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Contact Pager.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
                    }),
                  ),
                  primaryPhone: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Required. Contact primary phone type.  Must match Company setup.  Valid  values are H (Home), M (Mobile), P (Pager), W (Work)',
                    }),
                  ),
                  priority: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Required. Contact priority. Valid values are *P* (Primary) or *S* (Secondary).',
                    }),
                  ),
                  relationship: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Required. Contact relationship.  Must match Company setup.  Common values are Spouse, Mother, Father.',
                    }),
                  ),
                  state: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'State or Province.  If U.S. address, must be valid 2 character state code.  Common values are *IL* (Illinois), *CA* (California).',
                    }),
                  ),
                  syncEmployeeInfo: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Valid values are *true* or *false*.' }),
                  ),
                  workExtension: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: 'Work Extension.' }),
                  ),
                  workPhone: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Contact Work Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
                    }),
                  ),
                  zip: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Postal code.  If U.S. address, must be a valid zip code.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'address1',
                        'address2',
                        'city',
                        'country',
                        'county',
                        'email',
                        'firstName',
                        'homePhone',
                        'lastName',
                        'mobilePhone',
                        'notes',
                        'pager',
                        'primaryPhone',
                        'priority',
                        'relationship',
                        'state',
                        'syncEmployeeInfo',
                        'workExtension',
                        'workPhone',
                        'zip',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'The emergency contact model' }),
            ).annotate({ description: 'Add or update Emergency Contacts.' }),
          ),
          ethnicity: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Employee ethnicity.<br  /> Max length: 10',
            }),
          ),
          federalTax: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                amount: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description: 'Tax amount. <br  />Decimal (12,2)',
                  }),
                ),
                deductionsAmount: Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
                  }),
                ),
                dependentsAmount: Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
                  }),
                ),
                exemptions: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description: 'Federal tax exemptions value. <br  />Decimal (12,2)',
                  }),
                ),
                filingStatus: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee federal filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
                  }),
                ),
                higherRate: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
                  }),
                ),
                otherIncomeAmount: Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
                  }),
                ),
                percentage: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description: 'Tax percentage. <br  />Decimal (12,2)',
                  }),
                ),
                taxCalculationCode: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
                  }),
                ),
                w4FormYear: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The federal W4 form year <br  />Integer',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'amount',
                      'deductionsAmount',
                      'dependentsAmount',
                      'exemptions',
                      'filingStatus',
                      'higherRate',
                      'otherIncomeAmount',
                      'percentage',
                      'taxCalculationCode',
                      'w4FormYear',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Add or update federal tax amount type (taxCalculationCode), amount or percentage, filing status, and exemptions.',
              }),
          ),
          firstName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Employee first name. <br  />Max length: 40',
            }),
          ),
          gender: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Employee gender. Common values *M* (Male), *F* (Female). <br  />Max length: 1',
            }),
          ),
          homeAddress: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                address1: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: '1st address line.<br  /> Max length: 40',
                  }),
                ),
                address2: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: '2nd address line. <br  /> Max length: 40',
                  }),
                ),
                city: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'City.<br  /> Max length: 40',
                  }),
                ),
                country: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Country.<br  /> Max length: 30',
                  }),
                ),
                county: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'County.<br  /> Max length: 30',
                  }),
                ),
                emailAddress: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Email. <br  />Max length: 50',
                  }),
                ),
                mobilePhone: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Mobile phone number.<br  /> Max length: 20',
                  }),
                ),
                phone: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Phone number.<br  /> Max length: 20',
                  }),
                ),
                postalCode: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Postal code.<br  /> Max length: 10',
                  }),
                ),
                state: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'State or province.<br  /> Max length: 2',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'address1',
                      'address2',
                      'city',
                      'country',
                      'county',
                      'emailAddress',
                      'mobilePhone',
                      'phone',
                      'postalCode',
                      'state',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  "Add or update employee's home address, personal phone numbers, and personal email.",
              }),
          ),
          isHighlyCompensated: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if employee meets the highly compensated employee criteria.',
            }),
          ),
          isSmoker: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates if employee is a smoker.' }),
          ),
          lastName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Employee last name. <br  />Max length: 40',
            }),
          ),
          localTax: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  exemptions: Schema.optionalKey(
                    Schema.NullOr(Schema.Number).annotate({
                      description: 'Local tax exemptions value.<br  />Decimal (12,2)',
                    }),
                  ),
                  exemptions2: Schema.optionalKey(
                    Schema.NullOr(Schema.Number).annotate({
                      description: 'Local tax exemptions 2 value.<br  />Decimal (12,2)',
                    }),
                  ),
                  filingStatus: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Employee local tax filing status. Must match specific local tax setup. <br  /> Max length: 50',
                    }),
                  ),
                  residentPSD: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Resident PSD (political subdivision code) applicable in PA. Must match Company setup.<br  /> Max length: 9',
                    }),
                  ),
                  taxCode: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Local tax code.<br  />Max length: 50',
                    }),
                  ),
                  workPSD: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Work location PSD. Must match Company setup. <br  /> Max length: 9',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'exemptions',
                        'exemptions2',
                        'filingStatus',
                        'residentPSD',
                        'taxCode',
                        'workPSD',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'The Local Tax model' }),
            )
              .check(Schema.isMaxLength(5))
              .annotate({
                description:
                  'Add, update, or delete local tax code, filing status, and exemptions including  PA-PSD taxes.',
              }),
          ),
          mainDirectDeposit: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                accountNumber: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Account number, entered without special characters and spaces. <br  />Max length: 17',
                  }),
                ),
                accountType: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1',
                  }),
                ),
                blockSpecial: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description:
                      'Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br />',
                  }),
                ),
                isSkipPreNote: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description: 'Indicates if account will not pre-note.',
                  }),
                ),
                nameOnAccount: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      "Name on the bank account. Defaults to employee's name. <br  />Max length: 30<br />",
                  }),
                ),
                preNoteDate: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  }),
                ),
                routingNumber: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'accountNumber',
                      'accountType',
                      'blockSpecial',
                      'isSkipPreNote',
                      'nameOnAccount',
                      'preNoteDate',
                      'routingNumber',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Add the main direct deposit account. After deposits are made to any additional direct deposit accounts, the remaining net check is deposited in the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay and replace with what is provided on the request. GET API will not return direct deposit data.',
              }),
          ),
          maritalStatus: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Employee marital status. Common values *D (Divorced), M (Married), S (Single), W (Widowed)*. <br  />Max length: 10',
            }),
          ),
          middleName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Employee middle name.<br  /> Max length: 20',
            }),
          ),
          nonPrimaryStateTax: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                amount: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description: 'State tax code.<br  /> Max length: 50',
                  }),
                ),
                deductionsAmount: Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
                  }),
                ),
                dependentsAmount: Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
                  }),
                ),
                exemptions: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description: 'State tax exemptions value.<br  />Decimal (12,2)',
                  }),
                ),
                exemptions2: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description: 'State tax exemptions 2 value.<br  />Decimal (12,2)',
                  }),
                ),
                filingStatus: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
                  }),
                ),
                higherRate: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
                  }),
                ),
                otherIncomeAmount: Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
                  }),
                ),
                percentage: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description: 'State Tax percentage. <br  />Decimal (12,2)',
                  }),
                ),
                reciprocityCode: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Non-primary state tax reciprocity code.<br  /> Max length: 50',
                  }),
                ),
                specialCheckCalc: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
                  }),
                ),
                taxCalculationCode: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
                  }),
                ),
                taxCode: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'State tax code.<br  /> Max length: 50',
                  }),
                ),
                w4FormYear: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The state W4 form year <br  />Integer',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'amount',
                      'deductionsAmount',
                      'dependentsAmount',
                      'exemptions',
                      'exemptions2',
                      'filingStatus',
                      'higherRate',
                      'otherIncomeAmount',
                      'percentage',
                      'reciprocityCode',
                      'specialCheckCalc',
                      'taxCalculationCode',
                      'taxCode',
                      'w4FormYear',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Add or update non-primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, supplemental check (specialCheckCalc), and reciprocity code information.',
              }),
          ),
          ownerPercent: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description:
                "Percentage of employee's ownership in the company, entered as a whole number. <br  /> Decimal (12,2)",
            }),
          ),
          preferredName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Employee preferred display name.<br  /> Max length: 20',
            }),
          ),
          primaryPayRate: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                annualSalary: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description: 'Employee annual salary.<br />Decimal (12,6)',
                  }),
                ),
                baseRate: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description:
                      'Employee base rate, used for Hourly employees. <br  />Decimal (12,6)',
                  }),
                ),
                beginCheckDate: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'The date of the first check on which the new pay rate will appear. This value is only applicable when updating an existing employee. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  }),
                ),
                changeReason: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Pay rate change reason.<br  /> Max length: 30',
                  }),
                ),
                defaultHours: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description:
                      'Employee default hours consistently worked. If autoPayType is set to D, employee will be paid hourly base rate for the defaultHours. <br  />Decimal (12,2)',
                  }),
                ),
                effectiveDate: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      "The date the employee's pay rate takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.",
                  }),
                ),
                isAutoPay: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description:
                      'If set to *True*, employee will be paid automatically using deafultHours.',
                  }),
                ),
                payFrequency: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee current pay frequency. Common values are *A (Annual), B (Bi-Weekly), D (Daily), M (Monthly), S (Semi-Monthly), Q (Quarterly), W (Weekly)*. <br  />Max length: 5',
                  }),
                ),
                payGrade: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee pay grade. Must match Company setup. <br  /> Max length: 10',
                  }),
                ),
                payRateNote: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Pay rate notes regarding employee.<br  /> Max length: 250',
                  }),
                ),
                payType: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee pay type (rate code). Valid values are *Hourly* or *Salary*. <br  />Max length: 10',
                  }),
                ),
                ratePer: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee base rate frequency used with payType Hourly. Common values are *Hour, Week*. Default is Hour. <br  />Max length: 10',
                  }),
                ),
                salary: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description:
                      'Employee gross salary per pay period used with payType Salary.<br  />Decimal (12,6)',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'annualSalary',
                      'baseRate',
                      'beginCheckDate',
                      'changeReason',
                      'defaultHours',
                      'effectiveDate',
                      'isAutoPay',
                      'payFrequency',
                      'payGrade',
                      'payRateNote',
                      'payType',
                      'ratePer',
                      'salary',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Add or update hourly or salary pay rate, effective date, and pay frequency.',
              }),
          ),
          primaryStateTax: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                amount: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description: 'State tax code.<br  /> Max length: 50',
                  }),
                ),
                deductionsAmount: Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
                  }),
                ),
                dependentsAmount: Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
                  }),
                ),
                exemptions: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description: 'State tax exemptions value.<br  />Decimal (12,2)',
                  }),
                ),
                exemptions2: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description: 'State tax exemptions 2 value.<br  />Decimal (12,2)',
                  }),
                ),
                filingStatus: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
                  }),
                ),
                higherRate: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
                  }),
                ),
                otherIncomeAmount: Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
                  }),
                ),
                percentage: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description: 'State Tax percentage. <br  />Decimal (12,2)',
                  }),
                ),
                specialCheckCalc: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
                  }),
                ),
                taxCalculationCode: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
                  }),
                ),
                taxCode: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'State tax code.<br  /> Max length: 50',
                  }),
                ),
                w4FormYear: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The state W4 form year <br  />Integer',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'amount',
                      'deductionsAmount',
                      'dependentsAmount',
                      'exemptions',
                      'exemptions2',
                      'filingStatus',
                      'higherRate',
                      'otherIncomeAmount',
                      'percentage',
                      'specialCheckCalc',
                      'taxCalculationCode',
                      'taxCode',
                      'w4FormYear',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Add or update primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, and supplemental check (specialCheckCalc) information. Only one primary state is allowed. Sending an updated primary state will replace the current primary state.',
              }),
          ),
          priorLastName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Prior last name if applicable.<br  />Max length: 40',
            }),
          ),
          salutation: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Employee preferred salutation. <br  />Max length: 10',
            }),
          ),
          ssn: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Employee social security number. Leave it blank if valid social security number not available. <br  />Max length: 11',
            }),
          ),
          status: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                adjustedSeniorityDate: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Adjusted seniority date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  }),
                ),
                changeReason: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee status change reason. Must match Company setup.<br  /> Max length: 15',
                  }),
                ),
                effectiveDate: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  }),
                ),
                employeeStatus: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee current work status. Common values are *A* (Active), *L* (Leave of Absence), *T* (Terminated). <br  />Max length: 20',
                  }),
                ),
                hireDate: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee hired date. Updates to hire date are not allowed and will be ignored. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  }),
                ),
                isEligibleForRehire: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description: 'Indicates if employee eligible for rehire.',
                  }),
                ),
                reHireDate: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Rehire date if employee is rehired.  Updates to re-hire date are not allowed and will be ignored. Common formats are *MM-DD-CCYY, CCYY-MM-DD*.',
                  }),
                ),
                statusType: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'The Status Type associated with the Employee Status code. Each Employee Status  code for a company is assigned to one of the Status Type values of  A (Active), L (Leave of Absence), T (Terminated).',
                  }),
                ),
                terminationDate: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee termination date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'adjustedSeniorityDate',
                      'changeReason',
                      'effectiveDate',
                      'employeeStatus',
                      'hireDate',
                      'isEligibleForRehire',
                      'reHireDate',
                      'statusType',
                      'terminationDate',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Add or update employee status, change reason, effective date, and adjusted seniority date. Note that companies that are still in Implementation cannot hire future employees.',
              }),
          ),
          suffix: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Employee name suffix. Common values are *Jr, Sr, II*.<br  />Max length: 30',
            }),
          ),
          taxSetup: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                fitwExemptNotes: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Notes for FITW exemption.<br  /> Max length: 250',
                  }),
                ),
                fitwExemptReason: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Reason code for FITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
                  }),
                ),
                futaExemptNotes: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Notes for FUTA exemption.<br  /> Max length: 250',
                  }),
                ),
                futaExemptReason: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Reason code for FUTA exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br  /> Max length: 30',
                  }),
                ),
                isEmployee943: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates if employee in agriculture or farming.',
                  }),
                ),
                isPension: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates if employee is eligible for pension.',
                  }),
                ),
                isStatutory: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Indicates if employee is statutory.' }),
                ),
                medExemptNotes: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Notes for Medicare exemption.<br  /> Max length: 250',
                  }),
                ),
                medExemptReason: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Reason code for Medicare exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br  /> Max length: 30',
                  }),
                ),
                sitwExemptNotes: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Notes for SITW exemption.<br  /> Max length: 250',
                  }),
                ),
                sitwExemptReason: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Reason code for SITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
                  }),
                ),
                ssExemptNotes: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Notes for Social Security exemption.<br  /> Max length: 250',
                  }),
                ),
                ssExemptReason: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Reason code for Social Security exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
                  }),
                ),
                suiExemptNotes: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Notes for SUI exemption.<br  /> Max length: 250',
                  }),
                ),
                suiExemptReason: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Reason code for SUI exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
                  }),
                ),
                suiState: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee SUI (State Unemployment Insurance) state. <br  />Max length: 2',
                  }),
                ),
                taxDistributionCode1099R: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee 1099R distribution code. Common values are *7* (Normal Distribution), *F* (Charitable Gift Annuity). <br  />Max length: 1',
                  }),
                ),
                taxForm: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee tax form for reporting income. Valid values are *W2, 1099M, 1099R*. Default is W2. <br  />Max length: 15',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'fitwExemptNotes',
                      'fitwExemptReason',
                      'futaExemptNotes',
                      'futaExemptReason',
                      'isEmployee943',
                      'isPension',
                      'isStatutory',
                      'medExemptNotes',
                      'medExemptReason',
                      'sitwExemptNotes',
                      'sitwExemptReason',
                      'ssExemptNotes',
                      'ssExemptReason',
                      'suiExemptNotes',
                      'suiExemptReason',
                      'suiState',
                      'taxDistributionCode1099R',
                      'taxForm',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Add tax form, 1099 exempt reasons and notes, and 943 agricultural employee information. Once the employee receives wages, this information cannot be updated. Add or update SUI tax state, retirement plan, and statutory information.',
              }),
          ),
          veteranDescription: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Indicates if employee is a veteran.',
            }),
          ),
          webTime: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                badgeNumber: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Badge number usually issued for time and attendance system use. <br  />Max length: 50',
                  }),
                ),
                chargeRate: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description:
                      'Rate to be charged to third party for time worked by the employee. It is most commonly referenced in the Cost Center Charge, Cost Center Charge vs. Cost Reports, and the Customer Invoice time and attendance reports. <br  />Decimal (12,2)',
                  }),
                ),
                isTimeLaborEnabled: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description:
                      'If set to true, changes to employee data will be reflected in Web Time.',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['badgeNumber', 'chargeRate', 'isTimeLaborEnabled'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Add or update Web Time badge number and charge rate and synchronize Web Pay and Web Time employee data.',
              }),
          ),
          workAddress: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                address1: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: '1st address line.<br  /> Max length: 40',
                  }),
                ),
                address2: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: '2nd address line. <br  /> Max length: 40',
                  }),
                ),
                city: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'City.<br  /> Max length: 40',
                  }),
                ),
                country: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Country.<br  /> Max length: 30',
                  }),
                ),
                county: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'County.<br  /> Max length: 30',
                  }),
                ),
                emailAddress: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Email. <br  />Max length: 50',
                  }),
                ),
                location: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Work Location name. <br />Max length: 50',
                  }),
                ),
                mailStop: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Employee mail stop.<br  /> Max length: 10',
                  }),
                ),
                mobilePhone: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Mobile phone number.<br  /> Max length: 20',
                  }),
                ),
                pager: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Employee pager number.<br  /> Max length: 20',
                  }),
                ),
                phone: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Phone number.<br  /> Max length: 20',
                  }),
                ),
                phoneExtension: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Phone number extension.<br  /> Max length: 10',
                  }),
                ),
                postalCode: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Postal code.<br  /> Max length: 10',
                  }),
                ),
                state: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'State or province.<br  /> Max length: 2',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'address1',
                      'address2',
                      'city',
                      'country',
                      'county',
                      'emailAddress',
                      'location',
                      'mailStop',
                      'mobilePhone',
                      'pager',
                      'phone',
                      'phoneExtension',
                      'postalCode',
                      'state',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  "Add or update employee's work address, phone numbers, and email. Work Location drop down field is not included.",
              }),
          ),
          workEligibility: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                alienOrAdmissionDocumentNumber: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      "Employee USCIS or Admission Number. <br  /> Must be 7-10 characters and may begin with an 'A'",
                  }),
                ),
                attestedDate: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'The date the I-9 Verification form was attested by Employer or Authorized representative. Common formats are *MM-DD-CCYY, CCYY-MM-DD*.',
                  }),
                ),
                countryOfIssuance: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'If Foreign Passport number is provided, provide its country of issuance. Must match Paylocity setup.<br  /> Max length: 30',
                  }),
                ),
                foreignPassportNumber: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Foreign Passport Number.<br  /> Max length: 50',
                  }),
                ),
                i94AdmissionNumber: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Form I-94 admission number.<br  /> Must be 11 numeric characters',
                  }),
                ),
                i9DateVerified: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  }),
                ),
                i9Notes: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: "Notes regarding employee's i9.<br  /> Max length: 4000",
                  }),
                ),
                isI9Verified: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description: 'Indicates if employee I9 is verified.',
                  }),
                ),
                isSsnVerified: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description: 'Indicates if employee SSN is verified.',
                  }),
                ),
                ssnDateVerified: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'The date of employer verification of employee SSN. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  }),
                ),
                ssnNotes: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: "Notes regarding employee's SSN.<br  /> Max length: 4000",
                  }),
                ),
                visaType: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee Visa type. Must match one of the system coded values.<br  /> Max length: 100',
                  }),
                ),
                workAuthorization: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Employee work authorization. Must match one of the system coded values.<br  /> Max length: 100',
                  }),
                ),
                workUntil: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'End date of employee work eligibility.  Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'alienOrAdmissionDocumentNumber',
                      'attestedDate',
                      'countryOfIssuance',
                      'foreignPassportNumber',
                      'i94AdmissionNumber',
                      'i9DateVerified',
                      'i9Notes',
                      'isI9Verified',
                      'isSsnVerified',
                      'ssnDateVerified',
                      'ssnNotes',
                      'visaType',
                      'workAuthorization',
                      'workUntil',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({ description: 'Add or update I-9 work authorization information.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2CompaniesCompanyIdEmployeesEmployeeIdAdditionalRates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          employeeId: Schema.String,
          changeReason: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Not required. If populated, must match one of the system coded values available in the Additional Rates Change Reason drop down.<br />',
            }),
          ),
          costCenter1: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 1 drop down. This cell must be in a text format.<br />',
            }),
          ),
          costCenter2: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 2 drop down. This cell must be in a text format.<br />',
            }),
          ),
          costCenter3: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 3 drop down. This cell must be in a text format.<br />',
            }),
          ),
          effectiveDate: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Required. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
            }),
          ),
          endCheckDate: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Not required. Must match one of the system coded check dates available in the Additional Rates End Check Date drop down. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
            }),
          ),
          job: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Not required. If populated, must match one of the system coded values available in the Additional Rates Job drop down.<br />',
            }),
          ),
          rate: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description:
                'Required. Enter dollar amount that corresponds to the Per selection.<br />',
            }),
          ),
          rateCode: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Required. If populated, must match one of the system coded values available in the Additional Rates Rate Code drop down.<br />',
            }),
          ),
          rateNotes: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Not required.<br  />Max length: 4000<br />',
            }),
          ),
          ratePer: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Required. Valid values are HOUR or WEEK.<br />',
            }),
          ),
          shift: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Not required. If populated, must match one of the system coded values available in the Additional Rates Shift drop down.<br />',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2CompaniesCompanyIdEmployeesEmployeeIdBenefitSetup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          employeeId: Schema.String,
          benefitClass: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Benefit Class code. Values are configured in Web Pay Company > Setup > Benefits > Classes.<br  />Max length: 30',
            }),
          ),
          benefitClassEffectiveDate: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Date when Benefit Class takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
            }),
          ),
          benefitSalary: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Salary used to configure benefits.<br  />Decimal(12,2)',
            }),
          ),
          benefitSalaryEffectiveDate: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Date when Benefit Salary takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
            }),
          ),
          doNotApplyAdministrativePeriod: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Applicable only for HR Enhanced clients and Benefit Classes with ACA Employment Type of Full Time.',
            }),
          ),
          isMeasureAcaEligibility: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Only valid for HR Enhanced clients and Benefit Classes that are ACA Employment Type of Full Time.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CompaniesCompanyIdEmployeesEmployeeIdDirectDeposit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DirectDepositSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CompaniesCompanyIdEmployeesEmployeeIdEarnings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EarningSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2CompaniesCompanyIdEmployeesEmployeeIdEarnings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          employeeId: Schema.String,
          agency: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Third-party agency associated with earning. Must match Company setup.<br  />Max length: 10',
            }),
          ),
          amount: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description:
                'Value that matches CalculationCode to add to gross wages. For percentage (%), enter whole number (10 = 10%).  <br  />Decimal(12,2)',
            }),
          ),
          annualMaximum: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description:
                'Year to Date dollar amount not to be exceeded for an earning in the calendar year. Used only with company driven maximums. <br  />Decimal(12,2)',
            }),
          ),
          calculationCode: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Defines how earnings are calculated. Common values are *% (percentage of gross), flat (flat dollar amount)*. Defaulted to the Company setup calcCode for earning. <br  />Max length: 20',
            }),
          ),
          costCenter1: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Cost Center associated with earning. Must match Company setup.<br  /> Max length: 10',
            }),
          ),
          costCenter2: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Cost Center associated with earning. Must match Company setup.<br  /> Max length: 10',
            }),
          ),
          costCenter3: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Cost Center associated with earning. Must match Company setup.<br  /> Max length: 10',
            }),
          ),
          earningCode: Schema.NullOr(Schema.String).annotate({
            description: 'Earning code. Must match Company setup. <br  />Max length: 10',
          }),
          effectiveDate: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Date earning is active. Defaulted to run date or check date based on Company setup. Common formats are MM-DD-CCYY, CCYY-MM-DD.',
            }),
          ),
          endDate: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Stop date of an earning. Common formats are MM-DD-CCYY, CCYY-MM-DD.',
            }),
          ),
          frequency: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Needed if earning is applied differently from the payroll frequency (one time earning for example).<br  /> Max length: 5',
            }),
          ),
          goal: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description:
                'Dollar amount. The employee earning will stop when the goal amount is reached.<br  /> Decimal(12,2)',
            }),
          ),
          hoursOrUnits: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description:
                'The value is used in conjunction with the Rate field. When entering Group Term Life Insurance (GTL), it should contain the full amount of the group term life insurance policy. <br  /> Decimal(12,2)',
            }),
          ),
          isSelfInsured: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Used for ACA. If not entered, defaulted to Company earning setup.',
            }),
          ),
          jobCode: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Job code associated with earnings. Must match Company setup.<br  /> Max length: 20',
            }),
          ),
          miscellaneousInfo: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Information to print on the check stub if agency is set up for this earning. <br  />Max length: 50',
            }),
          ),
          paidTowardsGoal: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Amount already paid to employee toward goal. <br  /> Decimal(12,2)',
            }),
          ),
          payPeriodMaximum: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description:
                'Maximum amount of the earning on a single paycheck. <br  /> Decimal(12,2)',
            }),
          ),
          payPeriodMinimum: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description:
                'Minimum amount of the earning on a single paycheck. <br  /> Decimal(12,2)',
            }),
          ),
          rate: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description:
                'Rate is used in conjunction with the hoursOrUnits field. <br  /> Decimal(12,2)',
            }),
          ),
          rateCode: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Rate Code applies to additional pay rates entered for an employee. Must match Company setup. <br  /> Max length: 10',
            }),
          ),
          startDate: Schema.NullOr(Schema.String).annotate({
            description:
              'Start date of an earning based on payroll calendar. Common formats are MM-DD-CCYY, CCYY-MM-DD.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          employeeId: Schema.String,
          earningCode: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EarningSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          employeeId: Schema.String,
          earningCode: Schema.String,
          startDate: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EarningSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          employeeId: Schema.String,
          earningCode: Schema.String,
          startDate: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2CompaniesCompanyIdEmployeesEmployeeIdEmergencyContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          employeeId: Schema.String,
          address1: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: '1st address line.' }),
          ),
          address2: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: '2nd address line.' }),
          ),
          city: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'City.' })),
          country: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'County.' }),
          ),
          county: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Country.  Must be a valid 3 character country code.  Common values are *USA* (United States), *CAN* (Canada).',
            }),
          ),
          email: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Contact email.  Must be valid email address format.',
            }),
          ),
          firstName: Schema.NullOr(Schema.String).annotate({
            description: 'Required. Contact first name. <br  />Max length: 40',
          }),
          homePhone: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Contact Home Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
            }),
          ),
          lastName: Schema.NullOr(Schema.String).annotate({
            description: 'Required. Contact last name. <br  />Max length: 40',
          }),
          mobilePhone: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Contact Mobile Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
            }),
          ),
          notes: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Notes. <br  />Max length: 1000',
            }),
          ),
          pager: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Contact Pager.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
            }),
          ),
          primaryPhone: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Required. Contact primary phone type.  Must match Company setup.  Valid  values are H (Home), M (Mobile), P (Pager), W (Work)',
            }),
          ),
          priority: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Required. Contact priority. Valid values are *P* (Primary) or *S* (Secondary).',
            }),
          ),
          relationship: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Required. Contact relationship.  Must match Company setup.  Common values are Spouse, Mother, Father.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'State or Province.  If U.S. address, must be valid 2 character state code.  Common values are *IL* (Illinois), *CA* (California).',
            }),
          ),
          syncEmployeeInfo: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Valid values are *true* or *false*.' }),
          ),
          workExtension: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Work Extension.' }),
          ),
          workPhone: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Contact Work Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
            }),
          ),
          zip: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Postal code.  If U.S. address, must be a valid zip code.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LocalTaxSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          employeeId: Schema.String,
          exemptions: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Local tax exemptions value.<br  />Decimal (12,2)',
            }),
          ),
          exemptions2: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Local tax exemptions 2 value.<br  />Decimal (12,2)',
            }),
          ),
          filingStatus: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Employee local tax filing status. Must match specific local tax setup. <br  /> Max length: 50',
            }),
          ),
          residentPSD: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Resident PSD (political subdivision code) applicable in PA. Must match Company setup.<br  /> Max length: 9',
            }),
          ),
          taxCode: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Local tax code.<br  />Max length: 50',
            }),
          ),
          workPSD: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Work location PSD. Must match Company setup. <br  /> Max length: 9',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          employeeId: Schema.String,
          taxCode: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LocalTaxSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          employeeId: Schema.String,
          taxCode: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2CompaniesCompanyIdEmployeesEmployeeIdNonprimaryStateTax: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          employeeId: Schema.String,
          amount: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'State tax code.<br  /> Max length: 50',
            }),
          ),
          deductionsAmount: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
            }),
          ),
          dependentsAmount: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
            }),
          ),
          exemptions: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'State tax exemptions value.<br  />Decimal (12,2)',
            }),
          ),
          exemptions2: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'State tax exemptions 2 value.<br  />Decimal (12,2)',
            }),
          ),
          filingStatus: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
            }),
          ),
          higherRate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
            }),
          ),
          otherIncomeAmount: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
            }),
          ),
          percentage: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'State Tax percentage. <br  />Decimal (12,2)',
            }),
          ),
          reciprocityCode: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Non-primary state tax reciprocity code.<br  /> Max length: 50',
            }),
          ),
          specialCheckCalc: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
            }),
          ),
          taxCalculationCode: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
            }),
          ),
          taxCode: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'State tax code.<br  /> Max length: 50',
            }),
          ),
          w4FormYear: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The state W4 form year <br  />Integer',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          employeeId: Schema.String,
          year: Schema.String,
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagenumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          includetotalcount: Schema.optionalKey(Schema.Boolean),
          codegroup: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PayStatementDetailsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearCheckDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          employeeId: Schema.String,
          year: Schema.String,
          checkDate: Schema.String,
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagenumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          includetotalcount: Schema.optionalKey(Schema.Boolean),
          codegroup: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PayStatementDetailsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          employeeId: Schema.String,
          year: Schema.String,
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagenumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          includetotalcount: Schema.optionalKey(Schema.Boolean),
          codegroup: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PayStatementSummarySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearCheckDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          employeeId: Schema.String,
          year: Schema.String,
          checkDate: Schema.String,
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagenumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          includetotalcount: Schema.optionalKey(Schema.Boolean),
          codegroup: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PayStatementSummarySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2CompaniesCompanyIdEmployeesEmployeeIdPrimaryStateTax: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          employeeId: Schema.String,
          amount: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'State tax code.<br  /> Max length: 50',
            }),
          ),
          deductionsAmount: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
            }),
          ),
          dependentsAmount: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
            }),
          ),
          exemptions: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'State tax exemptions value.<br  />Decimal (12,2)',
            }),
          ),
          exemptions2: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'State tax exemptions 2 value.<br  />Decimal (12,2)',
            }),
          ),
          filingStatus: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
            }),
          ),
          higherRate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
            }),
          ),
          otherIncomeAmount: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
            }),
          ),
          percentage: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'State Tax percentage. <br  />Decimal (12,2)',
            }),
          ),
          specialCheckCalc: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
            }),
          ),
          taxCalculationCode: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
            }),
          ),
          taxCode: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'State tax code.<br  /> Max length: 50',
            }),
          ),
          w4FormYear: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The state W4 form year <br  />Integer',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SensitiveDataSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          employeeId: Schema.String,
          disability: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                disability: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      "Description of employee's disability or accommodation.<br  />Max length: 50",
                  }),
                ),
                disabilityClassifications: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      classification: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description:
                            'Indicates the type of disability. This field is only allowed if hasDisability is set to 1=Yes. Values include:<br  /><br  />Auditory<br  />Cognitive, learning, and neurological<br  />Physical<br  />Speech<br  />Vision<br  />Prefer not to say<br  /><br  />Valid values can be obtained from Company Codes endpoint, codeResource = disabilityClassification',
                        }),
                      ),
                    }).annotate({ description: 'The disabilty classifications model' }),
                  ).annotate({
                    description: "Add or update employee's disability classifications",
                  }),
                ),
                hasDisability: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Indicates if the employee has a disability. Values include:<br  /><br  />0 = No<br  />1 = Yes<br  />2 = Prefer not to say',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['disability', 'disabilityClassifications', 'hasDisability'].includes(key),
                  ),
                ),
              )
              .annotate({ description: 'Add or update disability data.' }),
          ),
          ethnicity: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                ethnicRacialIdentities: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      description: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description:
                            "Employee's preferred or chosen ethnicity or race.<br  />Max length: 40.",
                        }),
                      ),
                    }).annotate({ description: 'The ethnic racial identity model' }),
                  ).annotate({ description: 'Add or update Ethnic Racial Identity' }),
                ),
                ethnicity: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      "Employee's legal ethnicity or race.<br  />A = Asian<br  />B = Black<br  />H = Hispanic<br  />I = American Indian<br  />N = Native Hawaiian or Pacific Islander<br  />T = Two or More Races<br  />W = White<br  /><br  />Valid values can be obtained from Company Codes endpoint, codeResource = ethnicity",
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['ethnicRacialIdentities', 'ethnicity'].includes(key),
                  ),
                ),
              )
              .annotate({ description: 'Add or update ethnicity data.' }),
          ),
          gender: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                displayPronouns: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description:
                      "Specifies whether employee's preferred pronouns will be displayed to co-workers in Community, Directory, etc. Values include:<br  /><br  />0 = No<br  />1 = Yes",
                  }),
                ),
                genderIdentityDescription: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      "Employee's preferred or chosen gender identification.<br  />Max length: 40",
                  }),
                ),
                identifyAsLegalGender: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      "Employee's self-identification of legal gender. Numerical values include:<br  /><br  />0 = No<br  />1 = Yes<br  />2 = Prefer not to say",
                  }),
                ),
                legalGender: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      "Employee's legal gender. Values include:<br  /><br  />M = Male<br  />F = Female<br  /><br  />Valid values can be obtained from Company Codes endpoint, codeResource = legalGender",
                  }),
                ),
                pronouns: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      "Employee's preferred or chosen pronouns. Values include:<br  /><br  />He / Him / His<br  />She / Her / Hers<br  />They / Them / Theirs<br  />Prefer not to say<br  /><br  />Valid values can be obtained from Company Codes endpoint, codeResource = preferredPronouns",
                  }),
                ),
                sexualOrientation: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      "Employee's self-identification of sexual orientation. Values may include values below. Additionally, any custom value may be provided.<br  /><br  />Asexual<br  />Gay / Lesbian<br  />Heterosexual / Straight<br  />Pansexual<br  />Queer<br  />Bisexual<br  />Prefer not to say",
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'displayPronouns',
                      'genderIdentityDescription',
                      'identifyAsLegalGender',
                      'legalGender',
                      'pronouns',
                      'sexualOrientation',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({ description: 'Add or update gender data.' }),
          ),
          veteran: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                isVeteran: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Indicates if the employee is a veteran.  Values include:<br  /><br  />0 = No<br  />1 = Yes<br  />2 = Prefer not to say',
                  }),
                ),
                veteran: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: "Employee's Veteran Notes<br  />Max length: 50",
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['isVeteran', 'veteran'].includes(key)),
                ),
              )
              .annotate({ description: 'Add or update veteran data.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CompaniesCompanyIdOpenapi: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CredentialsSecrets: t.procedure
    .input(Schema.toStandardSchemaV1(AddClientSecretSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(ClientCredentialsResponseSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WeblinkstagingCompaniesCompanyIdEmployeesNewemployees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          additionalDirectDeposit: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  accountNumber: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Account number, entered without special characters and spaces. <br  />Max length: 17<br />',
                    }),
                  ),
                  accountType: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1<br />',
                    }),
                  ),
                  amount: Schema.optionalKey(
                    Schema.NullOr(Schema.Number).annotate({
                      description:
                        'Amount value to be deposited to the account.<br  />Decimal (12,2)<br />',
                    }),
                  ),
                  amountType: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Amount type to indicate the context of the amount. Common values are *F* (FLAT), *F-* (Net Minus), *P* (Percent). <br  /> Max length: 5<br />',
                    }),
                  ),
                  isSkipPreNote: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description: 'Indicates if account will not pre-note.<br />',
                    }),
                  ),
                  preNoteDate: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
                    }),
                  ),
                  routingNumber: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9<br />',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'accountNumber',
                        'accountType',
                        'amount',
                        'amountType',
                        'isSkipPreNote',
                        'preNoteDate',
                        'routingNumber',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'The additional direct deposit model' }),
            )
              .check(Schema.isMaxLength(4))
              .annotate({
                description:
                  'Add up to 19 direct deposit accounts in addition to the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay and replace with information provided on the request. GET API will not return direct deposit data.',
              }),
          ),
          benefitSetup: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  benefitClass: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Benefit Class code. Values are configured in Web Pay Company > Setup > Benefits > Classes.<br  />Max length: 30',
                    }),
                  ),
                  benefitClassEffectiveDate: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Date when Benefit Class takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                    }),
                  ),
                  benefitSalary: Schema.optionalKey(
                    Schema.NullOr(Schema.Number).annotate({
                      description: 'Salary used to configure benefits.<br  />Decimal(12,2)',
                    }),
                  ),
                  benefitSalaryEffectiveDate: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Date when Benefit Salary takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                    }),
                  ),
                  doNotApplyAdministrativePeriod: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description:
                        'Applicable only for ACA Enhanced clients and Benefit Classes with ACA Employment Type of Full Time.',
                    }),
                  ),
                  isMeasureAcaEligibility: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description:
                        'Only valid for ACA Enhanced clients and Benefit Classes that are ACA Employment Type of Full Time.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'benefitClass',
                        'benefitClassEffectiveDate',
                        'benefitSalary',
                        'benefitSalaryEffectiveDate',
                        'doNotApplyAdministrativePeriod',
                        'isMeasureAcaEligibility',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'The benefit setup model' }),
            )
              .check(Schema.isMaxLength(1))
              .annotate({
                description:
                  'Add setup values used for employee benefits integration, insurance plan settings, and ACA reporting.',
              }),
          ),
          birthDate: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Employee birthdate. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
            }),
          ),
          customBooleanFields: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  category: Schema.Literal('PayrollAndHR').annotate({
                    description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
                  }),
                  label: Schema.NullOr(Schema.String).annotate({
                    description:
                      'The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
                  }),
                  value: Schema.NullOr(Schema.Boolean).annotate({
                    description: 'The custom boolean field value.',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['category', 'label', 'value'].includes(key)),
                  ),
                )
                .annotate({ description: '' }),
            )
              .check(Schema.isMaxLength(8))
              .annotate({ description: 'Up to 8 custom fields of boolean (checkbox) type value.' }),
          ),
          customDateFields: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  category: Schema.Literal('PayrollAndHR').annotate({
                    description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
                  }),
                  label: Schema.NullOr(Schema.String).annotate({
                    description:
                      'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
                  }),
                  value: Schema.NullOr(Schema.String).annotate({
                    description:
                      'The custom date field value.  Common formats include MM-DD-CCYY, CCYY-MM-DD.',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['category', 'label', 'value'].includes(key)),
                  ),
                )
                .annotate({ description: '' }),
            )
              .check(Schema.isMaxLength(8))
              .annotate({ description: 'Up to 8 custom fields of the date type value.' }),
          ),
          customDropDownFields: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  category: Schema.Literal('PayrollAndHR').annotate({
                    description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
                  }),
                  label: Schema.NullOr(Schema.String).annotate({
                    description:
                      'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
                  }),
                  value: Schema.NullOr(Schema.String).annotate({
                    description:
                      'The custom dropdown field value.  Values are configured in Web Pay Company > Setup > List Values > Lookup Values > Custom Fields: PayrollAndHR.  Max length: 10.',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['category', 'label', 'value'].includes(key)),
                  ),
                )
                .annotate({ description: '' }),
            )
              .check(Schema.isMaxLength(8))
              .annotate({ description: 'Up to 8 custom fields of the dropdown type value.' }),
          ),
          customNumberFields: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  category: Schema.Literal('PayrollAndHR').annotate({
                    description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
                  }),
                  label: Schema.NullOr(Schema.String).annotate({
                    description:
                      'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
                  }),
                  value: Schema.NullOr(Schema.Number).annotate({
                    description: 'The custom number field value.  Decimal (18,6).',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['category', 'label', 'value'].includes(key)),
                  ),
                )
                .annotate({ description: '' }),
            )
              .check(Schema.isMaxLength(8))
              .annotate({ description: 'Up to 8 custom fields of numeric type value.' }),
          ),
          customTextFields: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  category: Schema.Literal('PayrollAndHR').annotate({
                    description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
                  }),
                  label: Schema.NullOr(Schema.String).annotate({
                    description:
                      'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
                  }),
                  value: Schema.NullOr(Schema.String).annotate({
                    description: 'The custom text field value.  Max length: 255.',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['category', 'label', 'value'].includes(key)),
                  ),
                )
                .annotate({ description: '' }),
            )
              .check(Schema.isMaxLength(8))
              .annotate({ description: 'Up to 8 custom fields of text type value.' }),
          ),
          departmentPosition: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  changeReason: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Employee department/position change reason. Must match Company setup. <br  />Max length: 15',
                    }),
                  ),
                  clockBadgeNumber: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Employee clock badge number. Defaults to employeeId. <br  />Max length: 10',
                    }),
                  ),
                  costCenter1: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
                    }),
                  ),
                  costCenter2: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
                    }),
                  ),
                  costCenter3: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
                    }),
                  ),
                  effectiveDate: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'The date the position takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                    }),
                  ),
                  employeeType: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Employee current employment type. Common values *RFT (Regular Full Time), RPT (Regular Part Time), SNL (Seasonal), TFT (Temporary Full Time), TPT (Temporary Part Time)*. <br  />Max length: 10',
                    }),
                  ),
                  equalEmploymentOpportunityClass: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Values are configured in Company > Setup > HR > EEO Classes.<br  /> Max length: 10',
                    }),
                  ),
                  isMinimumWageExempt: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description: 'Indicates if employee is exempt from minimum wage.',
                    }),
                  ),
                  isOvertimeExempt: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description: 'Indicates if employee is exempt from overtime.',
                    }),
                  ),
                  isSupervisorReviewer: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description: 'Indicates if employee is a supervisor or reviewer.',
                    }),
                  ),
                  isUnionDuesCollected: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description: 'Indicates if union dues are collected.',
                    }),
                  ),
                  isUnionInitiationCollected: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description: 'Indicates if initiations fees are collected.',
                    }),
                  ),
                  jobTitle: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Employee current job title. <br  />Max length: 50',
                    }),
                  ),
                  payGroup: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Employee pay group. Must match Company setup. <br  /> Max length: 20',
                    }),
                  ),
                  positionCode: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Employee position code. Must match Company setup.<br  />Max length: 20',
                    }),
                  ),
                  shift: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Employee work shift.<br  />Max length: 255',
                    }),
                  ),
                  supervisorCompanyNumber: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        "Supervisor's company number. Defaults to employee company number.<br  />Max length: 9",
                    }),
                  ),
                  supervisorEmployeeId: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'EmployeeId of the supervisor. <br  />Max length: 10',
                    }),
                  ),
                  tipped: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Indicates if employee receives tips.',
                    }),
                  ),
                  unionAffiliationDate: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Employee union affiliation effective date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                    }),
                  ),
                  unionCode: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Employee union code. Must match Company setup. <br  />Max length: 10',
                    }),
                  ),
                  unionPosition: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Employee union position. Must match Company setup. <br  />Max length: 30',
                    }),
                  ),
                  workersCompensation: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Employee worker compensation code. Must match Company setup.<br  /> Max length: 10',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'changeReason',
                        'clockBadgeNumber',
                        'costCenter1',
                        'costCenter2',
                        'costCenter3',
                        'effectiveDate',
                        'employeeType',
                        'equalEmploymentOpportunityClass',
                        'isMinimumWageExempt',
                        'isOvertimeExempt',
                        'isSupervisorReviewer',
                        'isUnionDuesCollected',
                        'isUnionInitiationCollected',
                        'jobTitle',
                        'payGroup',
                        'positionCode',
                        'shift',
                        'supervisorCompanyNumber',
                        'supervisorEmployeeId',
                        'tipped',
                        'unionAffiliationDate',
                        'unionCode',
                        'unionPosition',
                        'workersCompensation',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'The Department Position model' }),
            )
              .check(Schema.isMaxLength(1))
              .annotate({
                description:
                  'Add home department cost center, position, supervisor, reviewer, employment type, EEO class, pay settings, and union information.',
              }),
          ),
          disabilityDescription: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Indicates if employee has disability status.',
            }),
          ),
          employeeId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Leave blank to have Web Pay automatically assign the next available employee ID.<br  /> Max length: 10',
            }),
          ),
          ethnicity: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Employee ethnicity.<br  /> Max length: 10',
            }),
          ),
          federalTax: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  amount: Schema.optionalKey(
                    Schema.NullOr(Schema.Number).annotate({
                      description: 'Tax amount. <br  />Decimal (12,2)',
                    }),
                  ),
                  deductionsAmount: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
                    }),
                  ),
                  dependentsAmount: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
                    }),
                  ),
                  exemptions: Schema.optionalKey(
                    Schema.NullOr(Schema.Number).annotate({
                      description: 'Federal tax exemptions value. <br  />Decimal (12,2)',
                    }),
                  ),
                  filingStatus: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Employee federal filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
                    }),
                  ),
                  higherRate: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
                    }),
                  ),
                  otherIncomeAmount: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
                    }),
                  ),
                  percentage: Schema.optionalKey(
                    Schema.NullOr(Schema.Number).annotate({
                      description: 'Tax percentage. <br  />Decimal (12,2)',
                    }),
                  ),
                  taxCalculationCode: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
                    }),
                  ),
                  w4FormYear: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The federal W4 form year <br  />Integer',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'amount',
                        'deductionsAmount',
                        'dependentsAmount',
                        'exemptions',
                        'filingStatus',
                        'higherRate',
                        'otherIncomeAmount',
                        'percentage',
                        'taxCalculationCode',
                        'w4FormYear',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'The Federal Tax model' }),
            )
              .check(Schema.isMaxLength(1))
              .annotate({
                description:
                  'Add federal tax amount type (taxCalculationCode), amount or percentage, filing status, and exemptions.',
              }),
          ),
          firstName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Employee first name. <br  />Max length: 40',
            }),
          ),
          fitwExemptReason: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Reason code for FITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
            }),
          ),
          futaExemptReason: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Reason code for FUTA exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br  /> Max length: 30',
            }),
          ),
          gender: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Employee gender. Common values *M* (Male), *F* (Female). <br  />Max length: 1',
            }),
          ),
          homeAddress: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  address1: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: '1st address line.<br  /> Max length: 40',
                    }),
                  ),
                  address2: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: '2nd address line. <br  /> Max length: 40',
                    }),
                  ),
                  city: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'City.<br  /> Max length: 40',
                    }),
                  ),
                  country: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Country.<br  /> Max length: 30',
                    }),
                  ),
                  county: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'County.<br  /> Max length: 30',
                    }),
                  ),
                  emailAddress: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Email. <br  />Max length: 50',
                    }),
                  ),
                  mobilePhone: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Mobile phone number.<br  /> Max length: 12',
                    }),
                  ),
                  phone: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Phone number.<br  /> Max length: 12',
                    }),
                  ),
                  postalCode: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Postal code.<br  /> Max length: 10',
                    }),
                  ),
                  state: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'State or province.<br  /> Max length: 2',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'address1',
                        'address2',
                        'city',
                        'country',
                        'county',
                        'emailAddress',
                        'mobilePhone',
                        'phone',
                        'postalCode',
                        'state',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'The address model' }),
            )
              .check(Schema.isMaxLength(1))
              .annotate({
                description:
                  "Add employee's home address, personal phone numbers, and personal email.",
              }),
          ),
          isEmployee943: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Indicates if employee in agriculture or farming.',
            }),
          ),
          isSmoker: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Indicates if employee is a smoker.',
            }),
          ),
          lastName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Employee last name. <br  />Max length: 40',
            }),
          ),
          localTax: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  exemptions: Schema.optionalKey(
                    Schema.NullOr(Schema.Number).annotate({
                      description: 'Local tax exemptions value.<br  />Decimal (12,2)',
                    }),
                  ),
                  exemptions2: Schema.optionalKey(
                    Schema.NullOr(Schema.Number).annotate({
                      description: 'Local tax exemptions 2 value.<br  />Decimal (12,2)',
                    }),
                  ),
                  filingStatus: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Employee local tax filing status. Must match specific local tax setup. <br  /> Max length: 50',
                    }),
                  ),
                  residentPSD: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Resident PSD (political subdivision code) applicable in PA. Must match Company setup.<br  /> Max length: 9',
                    }),
                  ),
                  taxCode: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Local tax code.<br  />Max length: 50',
                    }),
                  ),
                  workPSD: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Work location PSD. Must match Company setup. <br  /> Max length: 9',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'exemptions',
                        'exemptions2',
                        'filingStatus',
                        'residentPSD',
                        'taxCode',
                        'workPSD',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'The Local Tax model' }),
            )
              .check(Schema.isMaxLength(5))
              .annotate({
                description:
                  'Add local tax code, filing status, and exemptions including PA-PSD taxes.',
              }),
          ),
          mainDirectDeposit: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  accountNumber: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Account number, entered without special characters and spaces. <br  />Max length: 17',
                    }),
                  ),
                  accountType: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1',
                    }),
                  ),
                  isSkipPreNote: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description: 'Indicates if account will not pre-note.',
                    }),
                  ),
                  preNoteDate: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                    }),
                  ),
                  routingNumber: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'accountNumber',
                        'accountType',
                        'isSkipPreNote',
                        'preNoteDate',
                        'routingNumber',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'The Main Direct Deposit model' }),
            )
              .check(Schema.isMaxLength(1))
              .annotate({
                description:
                  'Add the main direct deposit account. After deposits are made to any additional direct deposit accounts, the remaining net check is deposited in the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay and replace with what is provided on the request. GET API will not return direct deposit data.',
              }),
          ),
          maritalStatus: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Employee marital status. Common values *D (Divorced), M (Married), S (Single), W (Widowed)*. <br  />Max length: 10',
            }),
          ),
          medExemptReason: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Reason code for Medicare exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br  /> Max length: 30',
            }),
          ),
          middleName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Employee middle name.<br  /> Max length: 20',
            }),
          ),
          nonPrimaryStateTax: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  amount: Schema.optionalKey(
                    Schema.NullOr(Schema.Number).annotate({
                      description: 'State tax code.<br  /> Max length: 50',
                    }),
                  ),
                  deductionsAmount: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
                    }),
                  ),
                  dependentsAmount: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
                    }),
                  ),
                  exemptions: Schema.optionalKey(
                    Schema.NullOr(Schema.Number).annotate({
                      description: 'State tax exemptions value.<br  />Decimal (12,2)',
                    }),
                  ),
                  exemptions2: Schema.optionalKey(
                    Schema.NullOr(Schema.Number).annotate({
                      description: 'State tax exemptions 2 value.<br  />Decimal (12,2)',
                    }),
                  ),
                  filingStatus: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
                    }),
                  ),
                  higherRate: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
                    }),
                  ),
                  otherIncomeAmount: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
                    }),
                  ),
                  percentage: Schema.optionalKey(
                    Schema.NullOr(Schema.Number).annotate({
                      description: 'State Tax percentage. <br  />Decimal (12,2)',
                    }),
                  ),
                  reciprocityCode: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Non-primary state tax reciprocity code.<br  /> Max length: 50',
                    }),
                  ),
                  specialCheckCalc: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
                    }),
                  ),
                  taxCalculationCode: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
                    }),
                  ),
                  taxCode: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'State tax code.<br  /> Max length: 50',
                    }),
                  ),
                  w4FormYear: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The state W4 form year <br  />Integer',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'amount',
                        'deductionsAmount',
                        'dependentsAmount',
                        'exemptions',
                        'exemptions2',
                        'filingStatus',
                        'higherRate',
                        'otherIncomeAmount',
                        'percentage',
                        'reciprocityCode',
                        'specialCheckCalc',
                        'taxCalculationCode',
                        'taxCode',
                        'w4FormYear',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'The Non-Primary State Tax model' }),
            )
              .check(Schema.isMaxLength(1))
              .annotate({
                description:
                  'Add non-primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, supplemental check (specialCheckCalc), and reciprocity code information.',
              }),
          ),
          preferredName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Employee preferred display name.<br  /> Max length: 20',
            }),
          ),
          primaryPayRate: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  baseRate: Schema.optionalKey(
                    Schema.NullOr(Schema.Number).annotate({
                      description:
                        'Employee base rate, used for Hourly employees. <br  />Decimal (12,2)',
                    }),
                  ),
                  changeReason: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Pay rate change reason.<br  /> Max length: 30',
                    }),
                  ),
                  defaultHours: Schema.optionalKey(
                    Schema.NullOr(Schema.Number).annotate({
                      description:
                        'Employee default hours consistently worked. If autoPayType is set to D, employee will be paid hourly base rate for the defaultHours. <br  />Decimal (12,2)',
                    }),
                  ),
                  effectiveDate: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        "The date the employee's pay rate takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.",
                    }),
                  ),
                  isAutoPay: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description:
                        'If set to *True*, employee will be paid automatically using deafultHours.',
                    }),
                  ),
                  payFrequency: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Employee current pay frequency. Common values are *A (Annual), B (Bi-Weekly), D (Daily), M (Monthly), S (Semi-Monthly), Q (Quarterly), W (Weekly)*. <br  />Max length: 5',
                    }),
                  ),
                  payGrade: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Employee pay grade. Must match Company setup. <br  /> Max length: 10',
                    }),
                  ),
                  payType: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Employee pay type (rate code). Valid values are *Hourly* or *Salary*. <br  />Max length: 10',
                    }),
                  ),
                  ratePer: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Employee base rate frequency used with payType Hourly. Common values are *Hour, Week*. Default is Hour. <br  />Max length: 10',
                    }),
                  ),
                  salary: Schema.optionalKey(
                    Schema.NullOr(Schema.Number).annotate({
                      description:
                        'Employee gross salary per pay period used with payType Salary.<br  />Decimal (12,6)',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'baseRate',
                        'changeReason',
                        'defaultHours',
                        'effectiveDate',
                        'isAutoPay',
                        'payFrequency',
                        'payGrade',
                        'payType',
                        'ratePer',
                        'salary',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'The Primary Pay Rate model' }),
            )
              .check(Schema.isMaxLength(1))
              .annotate({
                description: 'Add hourly or salary pay rate, effective date, and pay frequency.',
              }),
          ),
          primaryStateTax: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  amount: Schema.optionalKey(
                    Schema.NullOr(Schema.Number).annotate({
                      description: 'State tax code.<br  /> Max length: 50',
                    }),
                  ),
                  deductionsAmount: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
                    }),
                  ),
                  dependentsAmount: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
                    }),
                  ),
                  exemptions: Schema.optionalKey(
                    Schema.NullOr(Schema.Number).annotate({
                      description: 'State tax exemptions value.<br  />Decimal (12,2)',
                    }),
                  ),
                  exemptions2: Schema.optionalKey(
                    Schema.NullOr(Schema.Number).annotate({
                      description: 'State tax exemptions 2 value.<br  />Decimal (12,2)',
                    }),
                  ),
                  filingStatus: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
                    }),
                  ),
                  higherRate: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
                    }),
                  ),
                  otherIncomeAmount: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
                    }),
                  ),
                  percentage: Schema.optionalKey(
                    Schema.NullOr(Schema.Number).annotate({
                      description: 'State Tax percentage. <br  />Decimal (12,2)',
                    }),
                  ),
                  specialCheckCalc: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
                    }),
                  ),
                  taxCalculationCode: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
                    }),
                  ),
                  taxCode: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'State tax code.<br  /> Max length: 50',
                    }),
                  ),
                  w4FormYear: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The state W4 form year <br  />Integer',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'amount',
                        'deductionsAmount',
                        'dependentsAmount',
                        'exemptions',
                        'exemptions2',
                        'filingStatus',
                        'higherRate',
                        'otherIncomeAmount',
                        'percentage',
                        'specialCheckCalc',
                        'taxCalculationCode',
                        'taxCode',
                        'w4FormYear',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'The State Tax model' }),
            )
              .check(Schema.isMaxLength(1))
              .annotate({
                description:
                  'Add primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, and supplemental check (specialCheckCalc) information. Only one primary state is allowed.',
              }),
          ),
          priorLastName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Prior last name if applicable.<br  />Max length: 40',
            }),
          ),
          salutation: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Employee preferred salutation. <br  />Max length: 10',
            }),
          ),
          sitwExemptReason: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Reason code for SITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
            }),
          ),
          ssExemptReason: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Reason code for Social Security exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
            }),
          ),
          ssn: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Employee social security number. Leave it blank if valid social security number not available. <br  />Max length: 11',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  adjustedSeniorityDate: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Adjusted seniority date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                    }),
                  ),
                  changeReason: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Employee status change reason. Must match Company setup.<br  /> Max length: 15',
                    }),
                  ),
                  effectiveDate: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                    }),
                  ),
                  employeeStatus: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Employee current work status. Common values are *A* (Active), *L* (Leave of Absence), *T* (Terminated). <br  />Max length: 20',
                    }),
                  ),
                  hireDate: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Employee hired date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                    }),
                  ),
                  isEligibleForRehire: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description: 'Indicates if employee eligible for rehire.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'adjustedSeniorityDate',
                        'changeReason',
                        'effectiveDate',
                        'employeeStatus',
                        'hireDate',
                        'isEligibleForRehire',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'The employee status model' }),
            )
              .check(Schema.isMaxLength(1))
              .annotate({
                description:
                  'Add employee status, change reason, effective date, and adjusted seniority date. Note that companies that are still in Implementation cannot hire future employees.',
              }),
          ),
          suffix: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Employee name suffix. Common values are *Jr, Sr, II*.<br  />Max length: 30',
            }),
          ),
          suiExemptReason: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Reason code for SUI exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
            }),
          ),
          suiState: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Employee SUI (State Unemployment Insurance) state. <br  />Max length: 2',
            }),
          ),
          taxDistributionCode1099R: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Employee 1099R distribution code. Common values are *7* (Normal Distribution), *F* (Charitable Gift Annuity). <br  />Max length: 1',
            }),
          ),
          taxForm: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Employee tax form for reporting income. Valid values are *W2, 1099M, 1099R*. Default is W2. <br  />Max length: 15',
            }),
          ),
          veteranDescription: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Indicates if employee is a veteran.',
            }),
          ),
          webTime: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                badgeNumber: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Badge number usually issued for time and attendance system use. <br  />Max length: 50',
                  }),
                ),
                chargeRate: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description:
                      'Rate to be charged to third party for time worked by the employee. It is most commonly referenced in the Cost Center Charge, Cost Center Charge vs. Cost Reports, and the Customer Invoice time and attendance reports. <br  />Decimal (12,2)',
                  }),
                ),
                isTimeLaborEnabled: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description:
                      'If set to true, changes to employee data will be reflected in Web Time.',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['badgeNumber', 'chargeRate', 'isTimeLaborEnabled'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Add Web Time badge number and charge rate and synchronize Web Pay and Web Time employee data.',
              }),
          ),
          workAddress: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  address1: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: '1st address line.<br  /> Max length: 40',
                    }),
                  ),
                  address2: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: '2nd address line. <br  /> Max length: 40',
                    }),
                  ),
                  city: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'City.<br  /> Max length: 40',
                    }),
                  ),
                  country: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Country.<br  /> Max length: 30',
                    }),
                  ),
                  county: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'County.<br  /> Max length: 30',
                    }),
                  ),
                  emailAddress: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Email. <br  />Max length: 50',
                    }),
                  ),
                  mobilePhone: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Mobile phone number.<br  /> Max length: 12',
                    }),
                  ),
                  pager: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Employee pager number.<br  /> Max length: 20',
                    }),
                  ),
                  phone: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Phone number.<br  /> Max length: 12',
                    }),
                  ),
                  phoneExtension: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Phone number extension.<br  /> Max length: 10',
                    }),
                  ),
                  postalCode: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Postal code.<br  /> Max length: 10',
                    }),
                  ),
                  state: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'State or province.<br  /> Max length: 2',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'address1',
                        'address2',
                        'city',
                        'country',
                        'county',
                        'emailAddress',
                        'mobilePhone',
                        'pager',
                        'phone',
                        'phoneExtension',
                        'postalCode',
                        'state',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'The address model' }),
            )
              .check(Schema.isMaxLength(1))
              .annotate({
                description:
                  "Add employee's work address, phone numbers, and email. Work Location drop down field is not included.",
              }),
          ),
          workEligibility: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  alienOrAdmissionDocumentNumber: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        "Employee USCIS or Admission Number. <br  /> Must be 7-10 characters and may begin with an 'A'",
                    }),
                  ),
                  attestedDate: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'The date the I-9 Verification form was attested by Employer or Authorized representative. Common formats are *MM-DD-CCYY, CCYY-MM-DD*.',
                    }),
                  ),
                  countryOfIssuance: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'If Foreign Passport number is provided, provide its country of issuance. Must match Paylocity setup.<br  /> Max length: 30',
                    }),
                  ),
                  foreignPassportNumber: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Foreign Passport Number.<br  /> Max length: 50',
                    }),
                  ),
                  i94AdmissionNumber: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Form I-94 admission number.<br  /> Must be 11 numeric characters',
                    }),
                  ),
                  i9DateVerified: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                    }),
                  ),
                  i9Notes: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: "Notes regarding employee's i9.<br  /> Max length: 4000",
                    }),
                  ),
                  isI9Verified: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description: 'Indicates if employee I9 is verified.',
                    }),
                  ),
                  isSsnVerified: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description: 'Indicates if employee SSN is verified.',
                    }),
                  ),
                  ssnDateVerified: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'The date of employer verification of employee SSN. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                    }),
                  ),
                  ssnNotes: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: "Notes regarding employee's SSN.<br  /> Max length: 4000",
                    }),
                  ),
                  visaType: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Employee Visa type. Must match one of the system coded values.<br  /> Max length: 100',
                    }),
                  ),
                  workAuthorization: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Employee work authorization. Must match one of the system coded values.<br  /> Max length: 100',
                    }),
                  ),
                  workUntil: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'End date of employee work eligibility.  Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'alienOrAdmissionDocumentNumber',
                        'attestedDate',
                        'countryOfIssuance',
                        'foreignPassportNumber',
                        'i94AdmissionNumber',
                        'i9DateVerified',
                        'i9Notes',
                        'isI9Verified',
                        'isSsnVerified',
                        'ssnDateVerified',
                        'ssnNotes',
                        'visaType',
                        'workAuthorization',
                        'workUntil',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'The Work Eligibility model' }),
            )
              .check(Schema.isMaxLength(1))
              .annotate({ description: 'Add I-9 work authorization information.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TrackingNumberResponseSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
