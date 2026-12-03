import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
} from './components'

export const contract = {
  getV2CompaniesCompanyIdCodesCodeResource: oc
    .route({
      method: 'GET',
      path: '/v2/companies/{companyId}/codes/{codeResource}',
      tags: ['Company Codes'],
      summary: 'Get All Company Codes',
      description: 'Get All Company Codes for the selected company and resource',
      successDescription: 'Successfully retrieved',
    })
    .input(v.object({ companyId: v.string(), codeResource: v.string() }))
    .output(v.array(CompanyCodesSchema)),
  getV2CompaniesCompanyIdCustomfieldsCategory: oc
    .route({
      method: 'GET',
      path: '/v2/companies/{companyId}/customfields/{category}',
      tags: ['Custom Fields'],
      summary: 'Get All Custom Fields',
      description: 'Get All Custom Fields for the selected company',
      successDescription: 'Successfully retrieved',
    })
    .input(v.object({ companyId: v.string(), category: v.string() }))
    .output(v.array(CustomFieldDefinitionSchema)),
  postV2CompaniesCompanyIdEmployees: oc
    .route({
      method: 'POST',
      path: '/v2/companies/{companyId}/employees',
      tags: ['Employee'],
      summary: 'Add new employee',
      description:
        'New Employee API sends new employee data directly to Web Pay. Companies who use the New Hire Template in Web Pay may require additional fields when hiring employees. New Employee API Requests will honor these required fields.',
      successStatus: 201,
      successDescription: 'Successfully added',
    })
    .input(
      v.object({
        companyId: v.string(),
        additionalDirectDeposit: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.strictObject({
                      accountNumber: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Account number, entered without special characters and spaces. <br  />Max length: 17<br />',
                        ),
                      ),
                      accountType: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1<br />',
                        ),
                      ),
                      amount: v.pipe(
                        v.nullable(v.number()),
                        v.description(
                          'Amount value to be deposited to the account.<br  />Decimal (12,2)<br />',
                        ),
                      ),
                      amountType: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Amount type to indicate the context of the amount. Common values are *F* (FLAT), *F-* (Net Minus), *P* (Percent). <br  /> Max length: 5<br />',
                        ),
                      ),
                      blockSpecial: v.pipe(
                        v.nullable(v.boolean()),
                        v.description(
                          'Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br />',
                        ),
                      ),
                      isSkipPreNote: v.pipe(
                        v.nullable(v.boolean()),
                        v.description('Indicates if account will not pre-note.<br />'),
                      ),
                      nameOnAccount: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          "Name on the bank account. Defaults to employee's name. <br  />Max length: 30<br />",
                        ),
                      ),
                      preNoteDate: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
                        ),
                      ),
                      routingNumber: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9<br />',
                        ),
                      ),
                    }),
                  ),
                  v.description('The additional direct deposit model'),
                ),
              ),
              v.maxLength(19),
            ),
            v.description(
              'Add up to 19 direct deposit accounts in addition to the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay and replace with information provided on the request. GET API will not return direct deposit data.',
            ),
          ),
        ),
        additionalRate: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.strictObject({
                    changeReason: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Not required. If populated, must match one of the system coded values available in the Additional Rates Change Reason drop down.<br />',
                      ),
                    ),
                    costCenter1: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 1 drop down. This cell must be in a text format.<br />',
                      ),
                    ),
                    costCenter2: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 2 drop down. This cell must be in a text format.<br />',
                      ),
                    ),
                    costCenter3: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 3 drop down. This cell must be in a text format.<br />',
                      ),
                    ),
                    effectiveDate: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Required. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
                      ),
                    ),
                    endCheckDate: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Not required. Must match one of the system coded check dates available in the Additional Rates End Check Date drop down. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
                      ),
                    ),
                    job: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Not required. If populated, must match one of the system coded values available in the Additional Rates Job drop down.<br />',
                      ),
                    ),
                    rate: v.pipe(
                      v.nullable(v.number()),
                      v.description(
                        'Required. Enter dollar amount that corresponds to the Per selection.<br />',
                      ),
                    ),
                    rateCode: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Required. If populated, must match one of the system coded values available in the Additional Rates Rate Code drop down.<br />',
                      ),
                    ),
                    rateNotes: v.pipe(
                      v.nullable(v.string()),
                      v.description('Not required.<br  />Max length: 4000<br />'),
                    ),
                    ratePer: v.pipe(
                      v.nullable(v.string()),
                      v.description('Required. Valid values are HOUR or WEEK.<br />'),
                    ),
                    shift: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Not required. If populated, must match one of the system coded values available in the Additional Rates Shift drop down.<br />',
                      ),
                    ),
                  }),
                ),
                v.description('The additional pay rate model'),
              ),
            ),
            v.description('Add Additional Rates.'),
          ),
        ),
        benefitSetup: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                benefitClass: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Benefit Class code. Values are configured in Web Pay Company > Setup > Benefits > Classes.<br  />Max length: 30',
                  ),
                ),
                benefitClassEffectiveDate: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Date when Benefit Class takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  ),
                ),
                benefitSalary: v.pipe(
                  v.nullable(v.number()),
                  v.description('Salary used to configure benefits.<br  />Decimal(12,2)'),
                ),
                benefitSalaryEffectiveDate: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Date when Benefit Salary takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  ),
                ),
                doNotApplyAdministrativePeriod: v.pipe(
                  v.nullable(v.boolean()),
                  v.description(
                    'Applicable only for HR Enhanced clients and Benefit Classes with ACA Employment Type of Full Time.',
                  ),
                ),
                isMeasureAcaEligibility: v.pipe(
                  v.nullable(v.boolean()),
                  v.description(
                    'Only valid for HR Enhanced clients and Benefit Classes that are ACA Employment Type of Full Time.',
                  ),
                ),
              }),
            ),
            v.description(
              ' Add or update setup values used for employee benefits integration, insurance plan settings, and ACA reporting.',
            ),
          ),
        ),
        birthDate: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Employee birthdate. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.'),
          ),
        ),
        coEmpCode: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Unique idenifier for SSO.<br  />Max length: 20'),
          ),
        ),
        companyFEIN: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Company FEIN as defined in Web Pay, applicable with GET requests only.<br  /> Max length: 20',
            ),
          ),
        ),
        companyName: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Company name as defined in Web Pay, applicable with GET requests only.<br  /> Max length: 50',
            ),
          ),
        ),
        currency: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Employee is paid in this currency. <br  />Max length: 30'),
          ),
        ),
        customBooleanFields: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.strictObject({
                    category: v.pipe(
                      v.literal('PayrollAndHR'),
                      v.description(
                        "The custom field category.  Acceptable value is 'PayrollAndHR'.",
                      ),
                    ),
                    label: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
                      ),
                    ),
                    value: v.pipe(
                      v.nullable(v.boolean()),
                      v.description('The custom boolean field value.'),
                    ),
                  }),
                  v.description(''),
                ),
              ),
              v.maxLength(8),
            ),
            v.description('Up to 8 custom fields of boolean (checkbox) type value.'),
          ),
        ),
        customDateFields: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.strictObject({
                    category: v.pipe(
                      v.literal('PayrollAndHR'),
                      v.description(
                        "The custom field category.  Acceptable value is 'PayrollAndHR'.",
                      ),
                    ),
                    label: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
                      ),
                    ),
                    value: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The custom date field value.  Common formats include MM-DD-CCYY, CCYY-MM-DD.',
                      ),
                    ),
                  }),
                  v.description(''),
                ),
              ),
              v.maxLength(8),
            ),
            v.description('Up to 8 custom fields of the date type value.'),
          ),
        ),
        customDropDownFields: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.strictObject({
                    category: v.pipe(
                      v.literal('PayrollAndHR'),
                      v.description(
                        "The custom field category.  Acceptable value is 'PayrollAndHR'.",
                      ),
                    ),
                    label: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
                      ),
                    ),
                    value: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The custom dropdown field value.  Values are configured in Web Pay Company > Setup > List Values > Lookup Values > Custom Fields: PayrollAndHR.  Max length: 10.',
                      ),
                    ),
                  }),
                  v.description(''),
                ),
              ),
              v.maxLength(8),
            ),
            v.description('Up to 8 custom fields of the dropdown type value.'),
          ),
        ),
        customNumberFields: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.strictObject({
                    category: v.pipe(
                      v.literal('PayrollAndHR'),
                      v.description(
                        "The custom field category.  Acceptable value is 'PayrollAndHR'.",
                      ),
                    ),
                    label: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
                      ),
                    ),
                    value: v.pipe(
                      v.nullable(v.number()),
                      v.description('The custom number field value.  Decimal (18,6).'),
                    ),
                  }),
                  v.description(''),
                ),
              ),
              v.maxLength(8),
            ),
            v.description('Up to 8 custom fields of numeric type value.'),
          ),
        ),
        customTextFields: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.strictObject({
                    category: v.pipe(
                      v.literal('PayrollAndHR'),
                      v.description(
                        "The custom field category.  Acceptable value is 'PayrollAndHR'.",
                      ),
                    ),
                    label: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
                      ),
                    ),
                    value: v.pipe(
                      v.nullable(v.string()),
                      v.description('The custom text field value.  Max length: 255.'),
                    ),
                  }),
                  v.description(''),
                ),
              ),
              v.maxLength(8),
            ),
            v.description('Up to 8 custom fields of text type value.'),
          ),
        ),
        departmentPosition: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                changeReason: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee department/position change reason. Must match Company setup. <br  />Max length: 15',
                  ),
                ),
                clockBadgeNumber: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee clock badge number. Defaults to employeeId. <br  />Max length: 10',
                  ),
                ),
                costCenter1: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
                  ),
                ),
                costCenter2: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
                  ),
                ),
                costCenter3: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
                  ),
                ),
                effectiveDate: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The date the position takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  ),
                ),
                employeeType: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee current employment type. Common values *RFT (Regular Full Time), RPT (Regular Part Time), SNL (Seasonal), TFT (Temporary Full Time), TPT (Temporary Part Time)*. <br  />Max length: 10',
                  ),
                ),
                equalEmploymentOpportunityClass: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Values are configured in Company > Setup > HR > EEO Classes.<br  /> Max length: 10',
                  ),
                ),
                isMinimumWageExempt: v.pipe(
                  v.nullable(v.boolean()),
                  v.description('Indicates if employee is exempt from minimum wage.'),
                ),
                isOvertimeExempt: v.pipe(
                  v.nullable(v.boolean()),
                  v.description('Indicates if employee is exempt from overtime.'),
                ),
                isSupervisorReviewer: v.pipe(
                  v.nullable(v.boolean()),
                  v.description('Indicates if employee is a supervisor or reviewer.'),
                ),
                isUnionDuesCollected: v.pipe(
                  v.nullable(v.boolean()),
                  v.description('Indicates if union dues are collected.'),
                ),
                isUnionInitiationCollected: v.pipe(
                  v.nullable(v.boolean()),
                  v.description('Indicates if initiations fees are collected.'),
                ),
                jobTitle: v.pipe(
                  v.nullable(v.string()),
                  v.description('Employee current job title. <br  />Max length: 50'),
                ),
                payGroup: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee pay group. Must match Company setup. <br  /> Max length: 20',
                  ),
                ),
                positionCode: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee position code. Must match Company setup.<br  />Max length: 20',
                  ),
                ),
                reviewerCompanyNumber: v.pipe(
                  v.nullable(v.string()),
                  v.description('Company number of reviewer.<br />Max length: 9'),
                ),
                reviewerEmployeeId: v.pipe(
                  v.nullable(v.string()),
                  v.description('Employee id of the reviewer.<br />Max length: 10'),
                ),
                shift: v.pipe(
                  v.nullable(v.string()),
                  v.description('Employee work shift.<br  />Max length: 255'),
                ),
                supervisorCompanyNumber: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "Supervisor's company number. Defaults to employee company number.<br  />Max length: 9",
                  ),
                ),
                supervisorEmployeeId: v.pipe(
                  v.nullable(v.string()),
                  v.description('EmployeeId of the supervisor. <br  />Max length: 10'),
                ),
                tipped: v.pipe(
                  v.nullable(v.string()),
                  v.description('Indicates if employee receives tips.'),
                ),
                unionAffiliationDate: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee union affiliation effective date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  ),
                ),
                unionCode: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee union code. Must match Company setup. <br  />Max length: 10',
                  ),
                ),
                unionPosition: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee union position. Must match Company setup. <br  />Max length: 30',
                  ),
                ),
                workersCompensation: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee worker compensation code. Must match Company setup.<br  /> Max length: 10',
                  ),
                ),
              }),
            ),
            v.description(
              'Add or update home department cost center, position, supervisor, reviewer, employment type, EEO class, pay settings, and union information.',
            ),
          ),
        ),
        disabilityDescription: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Indicates if employee has disability status.'),
          ),
        ),
        emergencyContacts: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.strictObject({
                  address1: v.optional(
                    v.pipe(v.nullable(v.string()), v.description('1st address line.')),
                  ),
                  address2: v.optional(
                    v.pipe(v.nullable(v.string()), v.description('2nd address line.')),
                  ),
                  city: v.optional(v.pipe(v.nullable(v.string()), v.description('City.'))),
                  country: v.optional(v.pipe(v.nullable(v.string()), v.description('County.'))),
                  county: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Country.  Must be a valid 3 character country code.  Common values are *USA* (United States), *CAN* (Canada).',
                      ),
                    ),
                  ),
                  email: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description('Contact email.  Must be valid email address format.'),
                    ),
                  ),
                  firstName: v.pipe(
                    v.nullable(v.string()),
                    v.description('Required. Contact first name. <br  />Max length: 40'),
                  ),
                  homePhone: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Contact Home Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
                      ),
                    ),
                  ),
                  lastName: v.pipe(
                    v.nullable(v.string()),
                    v.description('Required. Contact last name. <br  />Max length: 40'),
                  ),
                  mobilePhone: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Contact Mobile Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
                      ),
                    ),
                  ),
                  notes: v.optional(
                    v.pipe(v.nullable(v.string()), v.description('Notes. <br  />Max length: 1000')),
                  ),
                  pager: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Contact Pager.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
                      ),
                    ),
                  ),
                  primaryPhone: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Required. Contact primary phone type.  Must match Company setup.  Valid  values are H (Home), M (Mobile), P (Pager), W (Work)',
                      ),
                    ),
                  ),
                  priority: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Required. Contact priority. Valid values are *P* (Primary) or *S* (Secondary).',
                      ),
                    ),
                  ),
                  relationship: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Required. Contact relationship.  Must match Company setup.  Common values are Spouse, Mother, Father.',
                      ),
                    ),
                  ),
                  state: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'State or Province.  If U.S. address, must be valid 2 character state code.  Common values are *IL* (Illinois), *CA* (California).',
                      ),
                    ),
                  ),
                  syncEmployeeInfo: v.optional(
                    v.pipe(v.boolean(), v.description('Valid values are *true* or *false*.')),
                  ),
                  workExtension: v.optional(
                    v.pipe(v.nullable(v.string()), v.description('Work Extension.')),
                  ),
                  workPhone: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Contact Work Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
                      ),
                    ),
                  ),
                  zip: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description('Postal code.  If U.S. address, must be a valid zip code.'),
                    ),
                  ),
                }),
                v.description('The emergency contact model'),
              ),
            ),
            v.description('Add or update Emergency Contacts.'),
          ),
        ),
        employeeId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Leave blank to have Web Pay automatically assign the next available employee ID.<br  />Max length: 9',
            ),
          ),
        ),
        ethnicity: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Employee ethnicity.<br  /> Max length: 10'),
          ),
        ),
        federalTax: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                amount: v.pipe(
                  v.nullable(v.number()),
                  v.description('Tax amount. <br  />Decimal (12,2)'),
                ),
                deductionsAmount: v.pipe(
                  v.number(),
                  v.description(
                    'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
                  ),
                ),
                dependentsAmount: v.pipe(
                  v.number(),
                  v.description(
                    'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
                  ),
                ),
                exemptions: v.pipe(
                  v.nullable(v.number()),
                  v.description('Federal tax exemptions value. <br  />Decimal (12,2)'),
                ),
                filingStatus: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee federal filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
                  ),
                ),
                higherRate: v.pipe(
                  v.boolean(),
                  v.description(
                    'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
                  ),
                ),
                otherIncomeAmount: v.pipe(
                  v.number(),
                  v.description(
                    'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
                  ),
                ),
                percentage: v.pipe(
                  v.nullable(v.number()),
                  v.description('Tax percentage. <br  />Decimal (12,2)'),
                ),
                taxCalculationCode: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
                  ),
                ),
                w4FormYear: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The federal W4 form year <br  />Integer'),
                ),
              }),
            ),
            v.description(
              'Add or update federal tax amount type (taxCalculationCode), amount or percentage, filing status, and exemptions.',
            ),
          ),
        ),
        firstName: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Employee first name. <br  />Max length: 40'),
          ),
        ),
        gender: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Employee gender. Common values *M* (Male), *F* (Female). <br  />Max length: 1',
            ),
          ),
        ),
        homeAddress: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                address1: v.pipe(
                  v.nullable(v.string()),
                  v.description('1st address line.<br  /> Max length: 40'),
                ),
                address2: v.pipe(
                  v.nullable(v.string()),
                  v.description('2nd address line. <br  /> Max length: 40'),
                ),
                city: v.pipe(v.nullable(v.string()), v.description('City.<br  /> Max length: 40')),
                country: v.pipe(
                  v.nullable(v.string()),
                  v.description('Country.<br  /> Max length: 30'),
                ),
                county: v.pipe(
                  v.nullable(v.string()),
                  v.description('County.<br  /> Max length: 30'),
                ),
                emailAddress: v.pipe(
                  v.nullable(v.string()),
                  v.description('Email. <br  />Max length: 50'),
                ),
                mobilePhone: v.pipe(
                  v.nullable(v.string()),
                  v.description('Mobile phone number.<br  /> Max length: 20'),
                ),
                phone: v.pipe(
                  v.nullable(v.string()),
                  v.description('Phone number.<br  /> Max length: 20'),
                ),
                postalCode: v.pipe(
                  v.nullable(v.string()),
                  v.description('Postal code.<br  /> Max length: 10'),
                ),
                state: v.pipe(
                  v.nullable(v.string()),
                  v.description('State or province.<br  /> Max length: 2'),
                ),
              }),
            ),
            v.description(
              "Add or update employee's home address, personal phone numbers, and personal email.",
            ),
          ),
        ),
        isHighlyCompensated: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if employee meets the highly compensated employee criteria.'),
          ),
        ),
        isSmoker: v.optional(
          v.pipe(v.boolean(), v.description('Indicates if employee is a smoker.')),
        ),
        lastName: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Employee last name. <br  />Max length: 40'),
          ),
        ),
        localTax: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.strictObject({
                      exemptions: v.pipe(
                        v.nullable(v.number()),
                        v.description('Local tax exemptions value.<br  />Decimal (12,2)'),
                      ),
                      exemptions2: v.pipe(
                        v.nullable(v.number()),
                        v.description('Local tax exemptions 2 value.<br  />Decimal (12,2)'),
                      ),
                      filingStatus: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Employee local tax filing status. Must match specific local tax setup. <br  /> Max length: 50',
                        ),
                      ),
                      residentPSD: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Resident PSD (political subdivision code) applicable in PA. Must match Company setup.<br  /> Max length: 9',
                        ),
                      ),
                      taxCode: v.pipe(
                        v.nullable(v.string()),
                        v.description('Local tax code.<br  />Max length: 50'),
                      ),
                      workPSD: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Work location PSD. Must match Company setup. <br  /> Max length: 9',
                        ),
                      ),
                    }),
                  ),
                  v.description('The Local Tax model'),
                ),
              ),
              v.maxLength(5),
            ),
            v.description(
              'Add, update, or delete local tax code, filing status, and exemptions including  PA-PSD taxes.',
            ),
          ),
        ),
        mainDirectDeposit: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                accountNumber: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Account number, entered without special characters and spaces. <br  />Max length: 17',
                  ),
                ),
                accountType: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1',
                  ),
                ),
                blockSpecial: v.pipe(
                  v.nullable(v.boolean()),
                  v.description(
                    'Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br />',
                  ),
                ),
                isSkipPreNote: v.pipe(
                  v.nullable(v.boolean()),
                  v.description('Indicates if account will not pre-note.'),
                ),
                nameOnAccount: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "Name on the bank account. Defaults to employee's name. <br  />Max length: 30<br />",
                  ),
                ),
                preNoteDate: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  ),
                ),
                routingNumber: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9',
                  ),
                ),
              }),
            ),
            v.description(
              'Add the main direct deposit account. After deposits are made to any additional direct deposit accounts, the remaining net check is deposited in the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay and replace with what is provided on the request. GET API will not return direct deposit data.',
            ),
          ),
        ),
        maritalStatus: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Employee marital status. Common values *D (Divorced), M (Married), S (Single), W (Widowed)*. <br  />Max length: 10',
            ),
          ),
        ),
        middleName: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Employee middle name.<br  /> Max length: 20'),
          ),
        ),
        nonPrimaryStateTax: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                amount: v.pipe(
                  v.nullable(v.number()),
                  v.description('State tax code.<br  /> Max length: 50'),
                ),
                deductionsAmount: v.pipe(
                  v.number(),
                  v.description(
                    'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
                  ),
                ),
                dependentsAmount: v.pipe(
                  v.number(),
                  v.description(
                    'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
                  ),
                ),
                exemptions: v.pipe(
                  v.nullable(v.number()),
                  v.description('State tax exemptions value.<br  />Decimal (12,2)'),
                ),
                exemptions2: v.pipe(
                  v.nullable(v.number()),
                  v.description('State tax exemptions 2 value.<br  />Decimal (12,2)'),
                ),
                filingStatus: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
                  ),
                ),
                higherRate: v.pipe(
                  v.boolean(),
                  v.description(
                    'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
                  ),
                ),
                otherIncomeAmount: v.pipe(
                  v.number(),
                  v.description(
                    'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
                  ),
                ),
                percentage: v.pipe(
                  v.nullable(v.number()),
                  v.description('State Tax percentage. <br  />Decimal (12,2)'),
                ),
                reciprocityCode: v.pipe(
                  v.nullable(v.string()),
                  v.description('Non-primary state tax reciprocity code.<br  /> Max length: 50'),
                ),
                specialCheckCalc: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
                  ),
                ),
                taxCalculationCode: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
                  ),
                ),
                taxCode: v.pipe(
                  v.nullable(v.string()),
                  v.description('State tax code.<br  /> Max length: 50'),
                ),
                w4FormYear: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The state W4 form year <br  />Integer'),
                ),
              }),
            ),
            v.description(
              'Add or update non-primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, supplemental check (specialCheckCalc), and reciprocity code information.',
            ),
          ),
        ),
        ownerPercent: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              "Percentage of employee's ownership in the company, entered as a whole number. <br  /> Decimal (12,2)",
            ),
          ),
        ),
        preferredName: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Employee preferred display name.<br  /> Max length: 20'),
          ),
        ),
        primaryPayRate: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                annualSalary: v.pipe(
                  v.nullable(v.number()),
                  v.description('Employee annual salary.<br />Decimal (12,6)'),
                ),
                baseRate: v.pipe(
                  v.nullable(v.number()),
                  v.description(
                    'Employee base rate, used for Hourly employees. <br  />Decimal (12,6)',
                  ),
                ),
                beginCheckDate: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The date of the first check on which the new pay rate will appear. This value is only applicable when updating an existing employee. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  ),
                ),
                changeReason: v.pipe(
                  v.nullable(v.string()),
                  v.description('Pay rate change reason.<br  /> Max length: 30'),
                ),
                defaultHours: v.pipe(
                  v.nullable(v.number()),
                  v.description(
                    'Employee default hours consistently worked. If autoPayType is set to D, employee will be paid hourly base rate for the defaultHours. <br  />Decimal (12,2)',
                  ),
                ),
                effectiveDate: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "The date the employee's pay rate takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.",
                  ),
                ),
                isAutoPay: v.pipe(
                  v.nullable(v.boolean()),
                  v.description(
                    'If set to *True*, employee will be paid automatically using deafultHours.',
                  ),
                ),
                payFrequency: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee current pay frequency. Common values are *A (Annual), B (Bi-Weekly), D (Daily), M (Monthly), S (Semi-Monthly), Q (Quarterly), W (Weekly)*. <br  />Max length: 5',
                  ),
                ),
                payGrade: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee pay grade. Must match Company setup. <br  /> Max length: 10',
                  ),
                ),
                payRateNote: v.pipe(
                  v.nullable(v.string()),
                  v.description('Pay rate notes regarding employee.<br  /> Max length: 250'),
                ),
                payType: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee pay type (rate code). Valid values are *Hourly* or *Salary*. <br  />Max length: 10',
                  ),
                ),
                ratePer: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee base rate frequency used with payType Hourly. Common values are *Hour, Week*. Default is Hour. <br  />Max length: 10',
                  ),
                ),
                salary: v.pipe(
                  v.nullable(v.number()),
                  v.description(
                    'Employee gross salary per pay period used with payType Salary.<br  />Decimal (12,6)',
                  ),
                ),
              }),
            ),
            v.description(
              'Add or update hourly or salary pay rate, effective date, and pay frequency.',
            ),
          ),
        ),
        primaryStateTax: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                amount: v.pipe(
                  v.nullable(v.number()),
                  v.description('State tax code.<br  /> Max length: 50'),
                ),
                deductionsAmount: v.pipe(
                  v.number(),
                  v.description(
                    'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
                  ),
                ),
                dependentsAmount: v.pipe(
                  v.number(),
                  v.description(
                    'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
                  ),
                ),
                exemptions: v.pipe(
                  v.nullable(v.number()),
                  v.description('State tax exemptions value.<br  />Decimal (12,2)'),
                ),
                exemptions2: v.pipe(
                  v.nullable(v.number()),
                  v.description('State tax exemptions 2 value.<br  />Decimal (12,2)'),
                ),
                filingStatus: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
                  ),
                ),
                higherRate: v.pipe(
                  v.boolean(),
                  v.description(
                    'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
                  ),
                ),
                otherIncomeAmount: v.pipe(
                  v.number(),
                  v.description(
                    'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
                  ),
                ),
                percentage: v.pipe(
                  v.nullable(v.number()),
                  v.description('State Tax percentage. <br  />Decimal (12,2)'),
                ),
                specialCheckCalc: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
                  ),
                ),
                taxCalculationCode: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
                  ),
                ),
                taxCode: v.pipe(
                  v.nullable(v.string()),
                  v.description('State tax code.<br  /> Max length: 50'),
                ),
                w4FormYear: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The state W4 form year <br  />Integer'),
                ),
              }),
            ),
            v.description(
              'Add or update primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, and supplemental check (specialCheckCalc) information. Only one primary state is allowed. Sending an updated primary state will replace the current primary state.',
            ),
          ),
        ),
        priorLastName: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Prior last name if applicable.<br  />Max length: 40'),
          ),
        ),
        salutation: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Employee preferred salutation. <br  />Max length: 10'),
          ),
        ),
        ssn: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Employee social security number. Leave it blank if valid social security number not available. <br  />Max length: 11',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                adjustedSeniorityDate: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Adjusted seniority date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  ),
                ),
                changeReason: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee status change reason. Must match Company setup.<br  /> Max length: 15',
                  ),
                ),
                effectiveDate: v.pipe(
                  v.nullable(v.string()),
                  v.description('Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.'),
                ),
                employeeStatus: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee current work status. Common values are *A* (Active), *L* (Leave of Absence), *T* (Terminated). <br  />Max length: 20',
                  ),
                ),
                hireDate: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee hired date. Updates to hire date are not allowed and will be ignored. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  ),
                ),
                isEligibleForRehire: v.pipe(
                  v.nullable(v.boolean()),
                  v.description('Indicates if employee eligible for rehire.'),
                ),
                reHireDate: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Rehire date if employee is rehired.  Updates to re-hire date are not allowed and will be ignored. Common formats are *MM-DD-CCYY, CCYY-MM-DD*.',
                  ),
                ),
                statusType: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The Status Type associated with the Employee Status code. Each Employee Status  code for a company is assigned to one of the Status Type values of  A (Active), L (Leave of Absence), T (Terminated).',
                  ),
                ),
                terminationDate: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee termination date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  ),
                ),
              }),
            ),
            v.description(
              'Add or update employee status, change reason, effective date, and adjusted seniority date. Note that companies that are still in Implementation cannot hire future employees.',
            ),
          ),
        ),
        suffix: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Employee name suffix. Common values are *Jr, Sr, II*.<br  />Max length: 30',
            ),
          ),
        ),
        taxSetup: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                fitwExemptNotes: v.pipe(
                  v.nullable(v.string()),
                  v.description('Notes for FITW exemption.<br  /> Max length: 250'),
                ),
                fitwExemptReason: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Reason code for FITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
                  ),
                ),
                futaExemptNotes: v.pipe(
                  v.nullable(v.string()),
                  v.description('Notes for FUTA exemption.<br  /> Max length: 250'),
                ),
                futaExemptReason: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Reason code for FUTA exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br  /> Max length: 30',
                  ),
                ),
                isEmployee943: v.pipe(
                  v.boolean(),
                  v.description('Indicates if employee in agriculture or farming.'),
                ),
                isPension: v.pipe(
                  v.boolean(),
                  v.description('Indicates if employee is eligible for pension.'),
                ),
                isStatutory: v.pipe(
                  v.boolean(),
                  v.description('Indicates if employee is statutory.'),
                ),
                medExemptNotes: v.pipe(
                  v.nullable(v.string()),
                  v.description('Notes for Medicare exemption.<br  /> Max length: 250'),
                ),
                medExemptReason: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Reason code for Medicare exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br  /> Max length: 30',
                  ),
                ),
                sitwExemptNotes: v.pipe(
                  v.nullable(v.string()),
                  v.description('Notes for SITW exemption.<br  /> Max length: 250'),
                ),
                sitwExemptReason: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Reason code for SITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
                  ),
                ),
                ssExemptNotes: v.pipe(
                  v.nullable(v.string()),
                  v.description('Notes for Social Security exemption.<br  /> Max length: 250'),
                ),
                ssExemptReason: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Reason code for Social Security exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
                  ),
                ),
                suiExemptNotes: v.pipe(
                  v.nullable(v.string()),
                  v.description('Notes for SUI exemption.<br  /> Max length: 250'),
                ),
                suiExemptReason: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Reason code for SUI exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
                  ),
                ),
                suiState: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee SUI (State Unemployment Insurance) state. <br  />Max length: 2',
                  ),
                ),
                taxDistributionCode1099R: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee 1099R distribution code. Common values are *7* (Normal Distribution), *F* (Charitable Gift Annuity). <br  />Max length: 1',
                  ),
                ),
                taxForm: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee tax form for reporting income. Valid values are *W2, 1099M, 1099R*. Default is W2. <br  />Max length: 15',
                  ),
                ),
              }),
            ),
            v.description(
              'Add tax form, 1099 exempt reasons and notes, and 943 agricultural employee information. Once the employee receives wages, this information cannot be updated. Add or update SUI tax state, retirement plan, and statutory information.',
            ),
          ),
        ),
        veteranDescription: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Indicates if employee is a veteran.')),
        ),
        webTime: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                badgeNumber: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Badge number usually issued for time and attendance system use. <br  />Max length: 50',
                  ),
                ),
                chargeRate: v.pipe(
                  v.nullable(v.number()),
                  v.description(
                    'Rate to be charged to third party for time worked by the employee. It is most commonly referenced in the Cost Center Charge, Cost Center Charge vs. Cost Reports, and the Customer Invoice time and attendance reports. <br  />Decimal (12,2)',
                  ),
                ),
                isTimeLaborEnabled: v.pipe(
                  v.nullable(v.boolean()),
                  v.description(
                    'If set to true, changes to employee data will be reflected in Web Time.',
                  ),
                ),
              }),
            ),
            v.description(
              'Add or update Web Time badge number and charge rate and synchronize Web Pay and Web Time employee data.',
            ),
          ),
        ),
        workAddress: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                address1: v.pipe(
                  v.nullable(v.string()),
                  v.description('1st address line.<br  /> Max length: 40'),
                ),
                address2: v.pipe(
                  v.nullable(v.string()),
                  v.description('2nd address line. <br  /> Max length: 40'),
                ),
                city: v.pipe(v.nullable(v.string()), v.description('City.<br  /> Max length: 40')),
                country: v.pipe(
                  v.nullable(v.string()),
                  v.description('Country.<br  /> Max length: 30'),
                ),
                county: v.pipe(
                  v.nullable(v.string()),
                  v.description('County.<br  /> Max length: 30'),
                ),
                emailAddress: v.pipe(
                  v.nullable(v.string()),
                  v.description('Email. <br  />Max length: 50'),
                ),
                location: v.pipe(
                  v.nullable(v.string()),
                  v.description('Work Location name. <br />Max length: 50'),
                ),
                mailStop: v.pipe(
                  v.nullable(v.string()),
                  v.description('Employee mail stop.<br  /> Max length: 10'),
                ),
                mobilePhone: v.pipe(
                  v.nullable(v.string()),
                  v.description('Mobile phone number.<br  /> Max length: 20'),
                ),
                pager: v.pipe(
                  v.nullable(v.string()),
                  v.description('Employee pager number.<br  /> Max length: 20'),
                ),
                phone: v.pipe(
                  v.nullable(v.string()),
                  v.description('Phone number.<br  /> Max length: 20'),
                ),
                phoneExtension: v.pipe(
                  v.nullable(v.string()),
                  v.description('Phone number extension.<br  /> Max length: 10'),
                ),
                postalCode: v.pipe(
                  v.nullable(v.string()),
                  v.description('Postal code.<br  /> Max length: 10'),
                ),
                state: v.pipe(
                  v.nullable(v.string()),
                  v.description('State or province.<br  /> Max length: 2'),
                ),
              }),
            ),
            v.description(
              "Add or update employee's work address, phone numbers, and email. Work Location drop down field is not included.",
            ),
          ),
        ),
        workEligibility: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                alienOrAdmissionDocumentNumber: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "Employee USCIS or Admission Number. <br  /> Must be 7-10 characters and may begin with an 'A'",
                  ),
                ),
                attestedDate: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The date the I-9 Verification form was attested by Employer or Authorized representative. Common formats are *MM-DD-CCYY, CCYY-MM-DD*.',
                  ),
                ),
                countryOfIssuance: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'If Foreign Passport number is provided, provide its country of issuance. Must match Paylocity setup.<br  /> Max length: 30',
                  ),
                ),
                foreignPassportNumber: v.pipe(
                  v.nullable(v.string()),
                  v.description('Foreign Passport Number.<br  /> Max length: 50'),
                ),
                i94AdmissionNumber: v.pipe(
                  v.nullable(v.string()),
                  v.description('Form I-94 admission number.<br  /> Must be 11 numeric characters'),
                ),
                i9DateVerified: v.pipe(
                  v.nullable(v.string()),
                  v.description('Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.'),
                ),
                i9Notes: v.pipe(
                  v.nullable(v.string()),
                  v.description("Notes regarding employee's i9.<br  /> Max length: 4000"),
                ),
                isI9Verified: v.pipe(
                  v.nullable(v.boolean()),
                  v.description('Indicates if employee I9 is verified.'),
                ),
                isSsnVerified: v.pipe(
                  v.nullable(v.boolean()),
                  v.description('Indicates if employee SSN is verified.'),
                ),
                ssnDateVerified: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The date of employer verification of employee SSN. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  ),
                ),
                ssnNotes: v.pipe(
                  v.nullable(v.string()),
                  v.description("Notes regarding employee's SSN.<br  /> Max length: 4000"),
                ),
                visaType: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee Visa type. Must match one of the system coded values.<br  /> Max length: 100',
                  ),
                ),
                workAuthorization: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee work authorization. Must match one of the system coded values.<br  /> Max length: 100',
                  ),
                ),
                workUntil: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'End date of employee work eligibility.  Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  ),
                ),
              }),
            ),
            v.description('Add or update I-9 work authorization information.'),
          ),
        ),
      }),
    )
    .output(EmployeeIdResponseSchema),
  getV2CompaniesCompanyIdEmployees: oc
    .route({
      method: 'GET',
      path: '/v2/companies/{companyId}/employees/',
      tags: ['Employee'],
      summary: 'Get all employees',
      description:
        'Get All Employees API will return employee data currently available in Web Pay.',
      successDescription: 'Successfully Retrieved',
    })
    .input(
      v.object({
        companyId: v.string(),
        pagesize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pagenumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        includetotalcount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(EmployeeInfoSchema)),
  getV2CompaniesCompanyIdEmployeesEmployeeId: oc
    .route({
      method: 'GET',
      path: '/v2/companies/{companyId}/employees/{employeeId}',
      tags: ['Employee'],
      summary: 'Get employee',
      description: 'Get Employee API will return employee data currently available in Web Pay.',
      successDescription: 'Successfully Retrieved',
    })
    .input(v.object({ companyId: v.string(), employeeId: v.string() }))
    .output(EmployeeSchema),
  patchV2CompaniesCompanyIdEmployeesEmployeeId: oc
    .route({
      method: 'PATCH',
      path: '/v2/companies/{companyId}/employees/{employeeId}',
      tags: ['Employee'],
      summary: 'Update employee',
      description: 'Update Employee API will update existing employee data in WebPay.',
      successDescription: 'Successfully Updated',
    })
    .input(
      v.object({
        companyId: v.string(),
        employeeId: v.string(),
        additionalDirectDeposit: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.strictObject({
                      accountNumber: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Account number, entered without special characters and spaces. <br  />Max length: 17<br />',
                        ),
                      ),
                      accountType: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1<br />',
                        ),
                      ),
                      amount: v.pipe(
                        v.nullable(v.number()),
                        v.description(
                          'Amount value to be deposited to the account.<br  />Decimal (12,2)<br />',
                        ),
                      ),
                      amountType: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Amount type to indicate the context of the amount. Common values are *F* (FLAT), *F-* (Net Minus), *P* (Percent). <br  /> Max length: 5<br />',
                        ),
                      ),
                      blockSpecial: v.pipe(
                        v.nullable(v.boolean()),
                        v.description(
                          'Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br />',
                        ),
                      ),
                      isSkipPreNote: v.pipe(
                        v.nullable(v.boolean()),
                        v.description('Indicates if account will not pre-note.<br />'),
                      ),
                      nameOnAccount: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          "Name on the bank account. Defaults to employee's name. <br  />Max length: 30<br />",
                        ),
                      ),
                      preNoteDate: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
                        ),
                      ),
                      routingNumber: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9<br />',
                        ),
                      ),
                    }),
                  ),
                  v.description('The additional direct deposit model'),
                ),
              ),
              v.maxLength(19),
            ),
            v.description(
              'Add up to 19 direct deposit accounts in addition to the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay and replace with information provided on the request. GET API will not return direct deposit data.',
            ),
          ),
        ),
        additionalRate: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.strictObject({
                    changeReason: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Not required. If populated, must match one of the system coded values available in the Additional Rates Change Reason drop down.<br />',
                      ),
                    ),
                    costCenter1: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 1 drop down. This cell must be in a text format.<br />',
                      ),
                    ),
                    costCenter2: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 2 drop down. This cell must be in a text format.<br />',
                      ),
                    ),
                    costCenter3: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 3 drop down. This cell must be in a text format.<br />',
                      ),
                    ),
                    effectiveDate: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Required. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
                      ),
                    ),
                    endCheckDate: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Not required. Must match one of the system coded check dates available in the Additional Rates End Check Date drop down. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
                      ),
                    ),
                    job: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Not required. If populated, must match one of the system coded values available in the Additional Rates Job drop down.<br />',
                      ),
                    ),
                    rate: v.pipe(
                      v.nullable(v.number()),
                      v.description(
                        'Required. Enter dollar amount that corresponds to the Per selection.<br />',
                      ),
                    ),
                    rateCode: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Required. If populated, must match one of the system coded values available in the Additional Rates Rate Code drop down.<br />',
                      ),
                    ),
                    rateNotes: v.pipe(
                      v.nullable(v.string()),
                      v.description('Not required.<br  />Max length: 4000<br />'),
                    ),
                    ratePer: v.pipe(
                      v.nullable(v.string()),
                      v.description('Required. Valid values are HOUR or WEEK.<br />'),
                    ),
                    shift: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Not required. If populated, must match one of the system coded values available in the Additional Rates Shift drop down.<br />',
                      ),
                    ),
                  }),
                ),
                v.description('The additional pay rate model'),
              ),
            ),
            v.description('Add Additional Rates.'),
          ),
        ),
        benefitSetup: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                benefitClass: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Benefit Class code. Values are configured in Web Pay Company > Setup > Benefits > Classes.<br  />Max length: 30',
                  ),
                ),
                benefitClassEffectiveDate: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Date when Benefit Class takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  ),
                ),
                benefitSalary: v.pipe(
                  v.nullable(v.number()),
                  v.description('Salary used to configure benefits.<br  />Decimal(12,2)'),
                ),
                benefitSalaryEffectiveDate: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Date when Benefit Salary takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  ),
                ),
                doNotApplyAdministrativePeriod: v.pipe(
                  v.nullable(v.boolean()),
                  v.description(
                    'Applicable only for HR Enhanced clients and Benefit Classes with ACA Employment Type of Full Time.',
                  ),
                ),
                isMeasureAcaEligibility: v.pipe(
                  v.nullable(v.boolean()),
                  v.description(
                    'Only valid for HR Enhanced clients and Benefit Classes that are ACA Employment Type of Full Time.',
                  ),
                ),
              }),
            ),
            v.description(
              ' Add or update setup values used for employee benefits integration, insurance plan settings, and ACA reporting.',
            ),
          ),
        ),
        birthDate: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Employee birthdate. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.'),
          ),
        ),
        coEmpCode: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Unique idenifier for SSO.<br  />Max length: 20'),
          ),
        ),
        companyFEIN: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Company FEIN as defined in Web Pay, applicable with GET requests only.<br  /> Max length: 20',
            ),
          ),
        ),
        companyName: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Company name as defined in Web Pay, applicable with GET requests only.<br  /> Max length: 50',
            ),
          ),
        ),
        currency: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Employee is paid in this currency. <br  />Max length: 30'),
          ),
        ),
        customBooleanFields: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.strictObject({
                    category: v.pipe(
                      v.literal('PayrollAndHR'),
                      v.description(
                        "The custom field category.  Acceptable value is 'PayrollAndHR'.",
                      ),
                    ),
                    label: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
                      ),
                    ),
                    value: v.pipe(
                      v.nullable(v.boolean()),
                      v.description('The custom boolean field value.'),
                    ),
                  }),
                  v.description(''),
                ),
              ),
              v.maxLength(8),
            ),
            v.description('Up to 8 custom fields of boolean (checkbox) type value.'),
          ),
        ),
        customDateFields: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.strictObject({
                    category: v.pipe(
                      v.literal('PayrollAndHR'),
                      v.description(
                        "The custom field category.  Acceptable value is 'PayrollAndHR'.",
                      ),
                    ),
                    label: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
                      ),
                    ),
                    value: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The custom date field value.  Common formats include MM-DD-CCYY, CCYY-MM-DD.',
                      ),
                    ),
                  }),
                  v.description(''),
                ),
              ),
              v.maxLength(8),
            ),
            v.description('Up to 8 custom fields of the date type value.'),
          ),
        ),
        customDropDownFields: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.strictObject({
                    category: v.pipe(
                      v.literal('PayrollAndHR'),
                      v.description(
                        "The custom field category.  Acceptable value is 'PayrollAndHR'.",
                      ),
                    ),
                    label: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
                      ),
                    ),
                    value: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The custom dropdown field value.  Values are configured in Web Pay Company > Setup > List Values > Lookup Values > Custom Fields: PayrollAndHR.  Max length: 10.',
                      ),
                    ),
                  }),
                  v.description(''),
                ),
              ),
              v.maxLength(8),
            ),
            v.description('Up to 8 custom fields of the dropdown type value.'),
          ),
        ),
        customNumberFields: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.strictObject({
                    category: v.pipe(
                      v.literal('PayrollAndHR'),
                      v.description(
                        "The custom field category.  Acceptable value is 'PayrollAndHR'.",
                      ),
                    ),
                    label: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
                      ),
                    ),
                    value: v.pipe(
                      v.nullable(v.number()),
                      v.description('The custom number field value.  Decimal (18,6).'),
                    ),
                  }),
                  v.description(''),
                ),
              ),
              v.maxLength(8),
            ),
            v.description('Up to 8 custom fields of numeric type value.'),
          ),
        ),
        customTextFields: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.strictObject({
                    category: v.pipe(
                      v.literal('PayrollAndHR'),
                      v.description(
                        "The custom field category.  Acceptable value is 'PayrollAndHR'.",
                      ),
                    ),
                    label: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
                      ),
                    ),
                    value: v.pipe(
                      v.nullable(v.string()),
                      v.description('The custom text field value.  Max length: 255.'),
                    ),
                  }),
                  v.description(''),
                ),
              ),
              v.maxLength(8),
            ),
            v.description('Up to 8 custom fields of text type value.'),
          ),
        ),
        departmentPosition: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                changeReason: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee department/position change reason. Must match Company setup. <br  />Max length: 15',
                  ),
                ),
                clockBadgeNumber: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee clock badge number. Defaults to employeeId. <br  />Max length: 10',
                  ),
                ),
                costCenter1: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
                  ),
                ),
                costCenter2: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
                  ),
                ),
                costCenter3: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
                  ),
                ),
                effectiveDate: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The date the position takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  ),
                ),
                employeeType: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee current employment type. Common values *RFT (Regular Full Time), RPT (Regular Part Time), SNL (Seasonal), TFT (Temporary Full Time), TPT (Temporary Part Time)*. <br  />Max length: 10',
                  ),
                ),
                equalEmploymentOpportunityClass: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Values are configured in Company > Setup > HR > EEO Classes.<br  /> Max length: 10',
                  ),
                ),
                isMinimumWageExempt: v.pipe(
                  v.nullable(v.boolean()),
                  v.description('Indicates if employee is exempt from minimum wage.'),
                ),
                isOvertimeExempt: v.pipe(
                  v.nullable(v.boolean()),
                  v.description('Indicates if employee is exempt from overtime.'),
                ),
                isSupervisorReviewer: v.pipe(
                  v.nullable(v.boolean()),
                  v.description('Indicates if employee is a supervisor or reviewer.'),
                ),
                isUnionDuesCollected: v.pipe(
                  v.nullable(v.boolean()),
                  v.description('Indicates if union dues are collected.'),
                ),
                isUnionInitiationCollected: v.pipe(
                  v.nullable(v.boolean()),
                  v.description('Indicates if initiations fees are collected.'),
                ),
                jobTitle: v.pipe(
                  v.nullable(v.string()),
                  v.description('Employee current job title. <br  />Max length: 50'),
                ),
                payGroup: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee pay group. Must match Company setup. <br  /> Max length: 20',
                  ),
                ),
                positionCode: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee position code. Must match Company setup.<br  />Max length: 20',
                  ),
                ),
                reviewerCompanyNumber: v.pipe(
                  v.nullable(v.string()),
                  v.description('Company number of reviewer.<br />Max length: 9'),
                ),
                reviewerEmployeeId: v.pipe(
                  v.nullable(v.string()),
                  v.description('Employee id of the reviewer.<br />Max length: 10'),
                ),
                shift: v.pipe(
                  v.nullable(v.string()),
                  v.description('Employee work shift.<br  />Max length: 255'),
                ),
                supervisorCompanyNumber: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "Supervisor's company number. Defaults to employee company number.<br  />Max length: 9",
                  ),
                ),
                supervisorEmployeeId: v.pipe(
                  v.nullable(v.string()),
                  v.description('EmployeeId of the supervisor. <br  />Max length: 10'),
                ),
                tipped: v.pipe(
                  v.nullable(v.string()),
                  v.description('Indicates if employee receives tips.'),
                ),
                unionAffiliationDate: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee union affiliation effective date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  ),
                ),
                unionCode: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee union code. Must match Company setup. <br  />Max length: 10',
                  ),
                ),
                unionPosition: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee union position. Must match Company setup. <br  />Max length: 30',
                  ),
                ),
                workersCompensation: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee worker compensation code. Must match Company setup.<br  /> Max length: 10',
                  ),
                ),
              }),
            ),
            v.description(
              'Add or update home department cost center, position, supervisor, reviewer, employment type, EEO class, pay settings, and union information.',
            ),
          ),
        ),
        disabilityDescription: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Indicates if employee has disability status.'),
          ),
        ),
        emergencyContacts: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.strictObject({
                  address1: v.optional(
                    v.pipe(v.nullable(v.string()), v.description('1st address line.')),
                  ),
                  address2: v.optional(
                    v.pipe(v.nullable(v.string()), v.description('2nd address line.')),
                  ),
                  city: v.optional(v.pipe(v.nullable(v.string()), v.description('City.'))),
                  country: v.optional(v.pipe(v.nullable(v.string()), v.description('County.'))),
                  county: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Country.  Must be a valid 3 character country code.  Common values are *USA* (United States), *CAN* (Canada).',
                      ),
                    ),
                  ),
                  email: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description('Contact email.  Must be valid email address format.'),
                    ),
                  ),
                  firstName: v.pipe(
                    v.nullable(v.string()),
                    v.description('Required. Contact first name. <br  />Max length: 40'),
                  ),
                  homePhone: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Contact Home Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
                      ),
                    ),
                  ),
                  lastName: v.pipe(
                    v.nullable(v.string()),
                    v.description('Required. Contact last name. <br  />Max length: 40'),
                  ),
                  mobilePhone: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Contact Mobile Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
                      ),
                    ),
                  ),
                  notes: v.optional(
                    v.pipe(v.nullable(v.string()), v.description('Notes. <br  />Max length: 1000')),
                  ),
                  pager: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Contact Pager.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
                      ),
                    ),
                  ),
                  primaryPhone: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Required. Contact primary phone type.  Must match Company setup.  Valid  values are H (Home), M (Mobile), P (Pager), W (Work)',
                      ),
                    ),
                  ),
                  priority: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Required. Contact priority. Valid values are *P* (Primary) or *S* (Secondary).',
                      ),
                    ),
                  ),
                  relationship: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Required. Contact relationship.  Must match Company setup.  Common values are Spouse, Mother, Father.',
                      ),
                    ),
                  ),
                  state: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'State or Province.  If U.S. address, must be valid 2 character state code.  Common values are *IL* (Illinois), *CA* (California).',
                      ),
                    ),
                  ),
                  syncEmployeeInfo: v.optional(
                    v.pipe(v.boolean(), v.description('Valid values are *true* or *false*.')),
                  ),
                  workExtension: v.optional(
                    v.pipe(v.nullable(v.string()), v.description('Work Extension.')),
                  ),
                  workPhone: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Contact Work Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
                      ),
                    ),
                  ),
                  zip: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description('Postal code.  If U.S. address, must be a valid zip code.'),
                    ),
                  ),
                }),
                v.description('The emergency contact model'),
              ),
            ),
            v.description('Add or update Emergency Contacts.'),
          ),
        ),
        ethnicity: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Employee ethnicity.<br  /> Max length: 10'),
          ),
        ),
        federalTax: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                amount: v.pipe(
                  v.nullable(v.number()),
                  v.description('Tax amount. <br  />Decimal (12,2)'),
                ),
                deductionsAmount: v.pipe(
                  v.number(),
                  v.description(
                    'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
                  ),
                ),
                dependentsAmount: v.pipe(
                  v.number(),
                  v.description(
                    'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
                  ),
                ),
                exemptions: v.pipe(
                  v.nullable(v.number()),
                  v.description('Federal tax exemptions value. <br  />Decimal (12,2)'),
                ),
                filingStatus: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee federal filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
                  ),
                ),
                higherRate: v.pipe(
                  v.boolean(),
                  v.description(
                    'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
                  ),
                ),
                otherIncomeAmount: v.pipe(
                  v.number(),
                  v.description(
                    'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
                  ),
                ),
                percentage: v.pipe(
                  v.nullable(v.number()),
                  v.description('Tax percentage. <br  />Decimal (12,2)'),
                ),
                taxCalculationCode: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
                  ),
                ),
                w4FormYear: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The federal W4 form year <br  />Integer'),
                ),
              }),
            ),
            v.description(
              'Add or update federal tax amount type (taxCalculationCode), amount or percentage, filing status, and exemptions.',
            ),
          ),
        ),
        firstName: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Employee first name. <br  />Max length: 40'),
          ),
        ),
        gender: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Employee gender. Common values *M* (Male), *F* (Female). <br  />Max length: 1',
            ),
          ),
        ),
        homeAddress: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                address1: v.pipe(
                  v.nullable(v.string()),
                  v.description('1st address line.<br  /> Max length: 40'),
                ),
                address2: v.pipe(
                  v.nullable(v.string()),
                  v.description('2nd address line. <br  /> Max length: 40'),
                ),
                city: v.pipe(v.nullable(v.string()), v.description('City.<br  /> Max length: 40')),
                country: v.pipe(
                  v.nullable(v.string()),
                  v.description('Country.<br  /> Max length: 30'),
                ),
                county: v.pipe(
                  v.nullable(v.string()),
                  v.description('County.<br  /> Max length: 30'),
                ),
                emailAddress: v.pipe(
                  v.nullable(v.string()),
                  v.description('Email. <br  />Max length: 50'),
                ),
                mobilePhone: v.pipe(
                  v.nullable(v.string()),
                  v.description('Mobile phone number.<br  /> Max length: 20'),
                ),
                phone: v.pipe(
                  v.nullable(v.string()),
                  v.description('Phone number.<br  /> Max length: 20'),
                ),
                postalCode: v.pipe(
                  v.nullable(v.string()),
                  v.description('Postal code.<br  /> Max length: 10'),
                ),
                state: v.pipe(
                  v.nullable(v.string()),
                  v.description('State or province.<br  /> Max length: 2'),
                ),
              }),
            ),
            v.description(
              "Add or update employee's home address, personal phone numbers, and personal email.",
            ),
          ),
        ),
        isHighlyCompensated: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if employee meets the highly compensated employee criteria.'),
          ),
        ),
        isSmoker: v.optional(
          v.pipe(v.boolean(), v.description('Indicates if employee is a smoker.')),
        ),
        lastName: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Employee last name. <br  />Max length: 40'),
          ),
        ),
        localTax: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.strictObject({
                      exemptions: v.pipe(
                        v.nullable(v.number()),
                        v.description('Local tax exemptions value.<br  />Decimal (12,2)'),
                      ),
                      exemptions2: v.pipe(
                        v.nullable(v.number()),
                        v.description('Local tax exemptions 2 value.<br  />Decimal (12,2)'),
                      ),
                      filingStatus: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Employee local tax filing status. Must match specific local tax setup. <br  /> Max length: 50',
                        ),
                      ),
                      residentPSD: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Resident PSD (political subdivision code) applicable in PA. Must match Company setup.<br  /> Max length: 9',
                        ),
                      ),
                      taxCode: v.pipe(
                        v.nullable(v.string()),
                        v.description('Local tax code.<br  />Max length: 50'),
                      ),
                      workPSD: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Work location PSD. Must match Company setup. <br  /> Max length: 9',
                        ),
                      ),
                    }),
                  ),
                  v.description('The Local Tax model'),
                ),
              ),
              v.maxLength(5),
            ),
            v.description(
              'Add, update, or delete local tax code, filing status, and exemptions including  PA-PSD taxes.',
            ),
          ),
        ),
        mainDirectDeposit: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                accountNumber: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Account number, entered without special characters and spaces. <br  />Max length: 17',
                  ),
                ),
                accountType: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1',
                  ),
                ),
                blockSpecial: v.pipe(
                  v.nullable(v.boolean()),
                  v.description(
                    'Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br />',
                  ),
                ),
                isSkipPreNote: v.pipe(
                  v.nullable(v.boolean()),
                  v.description('Indicates if account will not pre-note.'),
                ),
                nameOnAccount: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "Name on the bank account. Defaults to employee's name. <br  />Max length: 30<br />",
                  ),
                ),
                preNoteDate: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  ),
                ),
                routingNumber: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9',
                  ),
                ),
              }),
            ),
            v.description(
              'Add the main direct deposit account. After deposits are made to any additional direct deposit accounts, the remaining net check is deposited in the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay and replace with what is provided on the request. GET API will not return direct deposit data.',
            ),
          ),
        ),
        maritalStatus: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Employee marital status. Common values *D (Divorced), M (Married), S (Single), W (Widowed)*. <br  />Max length: 10',
            ),
          ),
        ),
        middleName: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Employee middle name.<br  /> Max length: 20'),
          ),
        ),
        nonPrimaryStateTax: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                amount: v.pipe(
                  v.nullable(v.number()),
                  v.description('State tax code.<br  /> Max length: 50'),
                ),
                deductionsAmount: v.pipe(
                  v.number(),
                  v.description(
                    'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
                  ),
                ),
                dependentsAmount: v.pipe(
                  v.number(),
                  v.description(
                    'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
                  ),
                ),
                exemptions: v.pipe(
                  v.nullable(v.number()),
                  v.description('State tax exemptions value.<br  />Decimal (12,2)'),
                ),
                exemptions2: v.pipe(
                  v.nullable(v.number()),
                  v.description('State tax exemptions 2 value.<br  />Decimal (12,2)'),
                ),
                filingStatus: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
                  ),
                ),
                higherRate: v.pipe(
                  v.boolean(),
                  v.description(
                    'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
                  ),
                ),
                otherIncomeAmount: v.pipe(
                  v.number(),
                  v.description(
                    'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
                  ),
                ),
                percentage: v.pipe(
                  v.nullable(v.number()),
                  v.description('State Tax percentage. <br  />Decimal (12,2)'),
                ),
                reciprocityCode: v.pipe(
                  v.nullable(v.string()),
                  v.description('Non-primary state tax reciprocity code.<br  /> Max length: 50'),
                ),
                specialCheckCalc: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
                  ),
                ),
                taxCalculationCode: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
                  ),
                ),
                taxCode: v.pipe(
                  v.nullable(v.string()),
                  v.description('State tax code.<br  /> Max length: 50'),
                ),
                w4FormYear: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The state W4 form year <br  />Integer'),
                ),
              }),
            ),
            v.description(
              'Add or update non-primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, supplemental check (specialCheckCalc), and reciprocity code information.',
            ),
          ),
        ),
        ownerPercent: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              "Percentage of employee's ownership in the company, entered as a whole number. <br  /> Decimal (12,2)",
            ),
          ),
        ),
        preferredName: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Employee preferred display name.<br  /> Max length: 20'),
          ),
        ),
        primaryPayRate: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                annualSalary: v.pipe(
                  v.nullable(v.number()),
                  v.description('Employee annual salary.<br />Decimal (12,6)'),
                ),
                baseRate: v.pipe(
                  v.nullable(v.number()),
                  v.description(
                    'Employee base rate, used for Hourly employees. <br  />Decimal (12,6)',
                  ),
                ),
                beginCheckDate: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The date of the first check on which the new pay rate will appear. This value is only applicable when updating an existing employee. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  ),
                ),
                changeReason: v.pipe(
                  v.nullable(v.string()),
                  v.description('Pay rate change reason.<br  /> Max length: 30'),
                ),
                defaultHours: v.pipe(
                  v.nullable(v.number()),
                  v.description(
                    'Employee default hours consistently worked. If autoPayType is set to D, employee will be paid hourly base rate for the defaultHours. <br  />Decimal (12,2)',
                  ),
                ),
                effectiveDate: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "The date the employee's pay rate takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.",
                  ),
                ),
                isAutoPay: v.pipe(
                  v.nullable(v.boolean()),
                  v.description(
                    'If set to *True*, employee will be paid automatically using deafultHours.',
                  ),
                ),
                payFrequency: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee current pay frequency. Common values are *A (Annual), B (Bi-Weekly), D (Daily), M (Monthly), S (Semi-Monthly), Q (Quarterly), W (Weekly)*. <br  />Max length: 5',
                  ),
                ),
                payGrade: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee pay grade. Must match Company setup. <br  /> Max length: 10',
                  ),
                ),
                payRateNote: v.pipe(
                  v.nullable(v.string()),
                  v.description('Pay rate notes regarding employee.<br  /> Max length: 250'),
                ),
                payType: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee pay type (rate code). Valid values are *Hourly* or *Salary*. <br  />Max length: 10',
                  ),
                ),
                ratePer: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee base rate frequency used with payType Hourly. Common values are *Hour, Week*. Default is Hour. <br  />Max length: 10',
                  ),
                ),
                salary: v.pipe(
                  v.nullable(v.number()),
                  v.description(
                    'Employee gross salary per pay period used with payType Salary.<br  />Decimal (12,6)',
                  ),
                ),
              }),
            ),
            v.description(
              'Add or update hourly or salary pay rate, effective date, and pay frequency.',
            ),
          ),
        ),
        primaryStateTax: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                amount: v.pipe(
                  v.nullable(v.number()),
                  v.description('State tax code.<br  /> Max length: 50'),
                ),
                deductionsAmount: v.pipe(
                  v.number(),
                  v.description(
                    'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
                  ),
                ),
                dependentsAmount: v.pipe(
                  v.number(),
                  v.description(
                    'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
                  ),
                ),
                exemptions: v.pipe(
                  v.nullable(v.number()),
                  v.description('State tax exemptions value.<br  />Decimal (12,2)'),
                ),
                exemptions2: v.pipe(
                  v.nullable(v.number()),
                  v.description('State tax exemptions 2 value.<br  />Decimal (12,2)'),
                ),
                filingStatus: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
                  ),
                ),
                higherRate: v.pipe(
                  v.boolean(),
                  v.description(
                    'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
                  ),
                ),
                otherIncomeAmount: v.pipe(
                  v.number(),
                  v.description(
                    'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
                  ),
                ),
                percentage: v.pipe(
                  v.nullable(v.number()),
                  v.description('State Tax percentage. <br  />Decimal (12,2)'),
                ),
                specialCheckCalc: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
                  ),
                ),
                taxCalculationCode: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
                  ),
                ),
                taxCode: v.pipe(
                  v.nullable(v.string()),
                  v.description('State tax code.<br  /> Max length: 50'),
                ),
                w4FormYear: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The state W4 form year <br  />Integer'),
                ),
              }),
            ),
            v.description(
              'Add or update primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, and supplemental check (specialCheckCalc) information. Only one primary state is allowed. Sending an updated primary state will replace the current primary state.',
            ),
          ),
        ),
        priorLastName: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Prior last name if applicable.<br  />Max length: 40'),
          ),
        ),
        salutation: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Employee preferred salutation. <br  />Max length: 10'),
          ),
        ),
        ssn: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Employee social security number. Leave it blank if valid social security number not available. <br  />Max length: 11',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                adjustedSeniorityDate: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Adjusted seniority date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  ),
                ),
                changeReason: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee status change reason. Must match Company setup.<br  /> Max length: 15',
                  ),
                ),
                effectiveDate: v.pipe(
                  v.nullable(v.string()),
                  v.description('Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.'),
                ),
                employeeStatus: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee current work status. Common values are *A* (Active), *L* (Leave of Absence), *T* (Terminated). <br  />Max length: 20',
                  ),
                ),
                hireDate: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee hired date. Updates to hire date are not allowed and will be ignored. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  ),
                ),
                isEligibleForRehire: v.pipe(
                  v.nullable(v.boolean()),
                  v.description('Indicates if employee eligible for rehire.'),
                ),
                reHireDate: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Rehire date if employee is rehired.  Updates to re-hire date are not allowed and will be ignored. Common formats are *MM-DD-CCYY, CCYY-MM-DD*.',
                  ),
                ),
                statusType: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The Status Type associated with the Employee Status code. Each Employee Status  code for a company is assigned to one of the Status Type values of  A (Active), L (Leave of Absence), T (Terminated).',
                  ),
                ),
                terminationDate: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee termination date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  ),
                ),
              }),
            ),
            v.description(
              'Add or update employee status, change reason, effective date, and adjusted seniority date. Note that companies that are still in Implementation cannot hire future employees.',
            ),
          ),
        ),
        suffix: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Employee name suffix. Common values are *Jr, Sr, II*.<br  />Max length: 30',
            ),
          ),
        ),
        taxSetup: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                fitwExemptNotes: v.pipe(
                  v.nullable(v.string()),
                  v.description('Notes for FITW exemption.<br  /> Max length: 250'),
                ),
                fitwExemptReason: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Reason code for FITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
                  ),
                ),
                futaExemptNotes: v.pipe(
                  v.nullable(v.string()),
                  v.description('Notes for FUTA exemption.<br  /> Max length: 250'),
                ),
                futaExemptReason: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Reason code for FUTA exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br  /> Max length: 30',
                  ),
                ),
                isEmployee943: v.pipe(
                  v.boolean(),
                  v.description('Indicates if employee in agriculture or farming.'),
                ),
                isPension: v.pipe(
                  v.boolean(),
                  v.description('Indicates if employee is eligible for pension.'),
                ),
                isStatutory: v.pipe(
                  v.boolean(),
                  v.description('Indicates if employee is statutory.'),
                ),
                medExemptNotes: v.pipe(
                  v.nullable(v.string()),
                  v.description('Notes for Medicare exemption.<br  /> Max length: 250'),
                ),
                medExemptReason: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Reason code for Medicare exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br  /> Max length: 30',
                  ),
                ),
                sitwExemptNotes: v.pipe(
                  v.nullable(v.string()),
                  v.description('Notes for SITW exemption.<br  /> Max length: 250'),
                ),
                sitwExemptReason: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Reason code for SITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
                  ),
                ),
                ssExemptNotes: v.pipe(
                  v.nullable(v.string()),
                  v.description('Notes for Social Security exemption.<br  /> Max length: 250'),
                ),
                ssExemptReason: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Reason code for Social Security exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
                  ),
                ),
                suiExemptNotes: v.pipe(
                  v.nullable(v.string()),
                  v.description('Notes for SUI exemption.<br  /> Max length: 250'),
                ),
                suiExemptReason: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Reason code for SUI exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
                  ),
                ),
                suiState: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee SUI (State Unemployment Insurance) state. <br  />Max length: 2',
                  ),
                ),
                taxDistributionCode1099R: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee 1099R distribution code. Common values are *7* (Normal Distribution), *F* (Charitable Gift Annuity). <br  />Max length: 1',
                  ),
                ),
                taxForm: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee tax form for reporting income. Valid values are *W2, 1099M, 1099R*. Default is W2. <br  />Max length: 15',
                  ),
                ),
              }),
            ),
            v.description(
              'Add tax form, 1099 exempt reasons and notes, and 943 agricultural employee information. Once the employee receives wages, this information cannot be updated. Add or update SUI tax state, retirement plan, and statutory information.',
            ),
          ),
        ),
        veteranDescription: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Indicates if employee is a veteran.')),
        ),
        webTime: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                badgeNumber: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Badge number usually issued for time and attendance system use. <br  />Max length: 50',
                  ),
                ),
                chargeRate: v.pipe(
                  v.nullable(v.number()),
                  v.description(
                    'Rate to be charged to third party for time worked by the employee. It is most commonly referenced in the Cost Center Charge, Cost Center Charge vs. Cost Reports, and the Customer Invoice time and attendance reports. <br  />Decimal (12,2)',
                  ),
                ),
                isTimeLaborEnabled: v.pipe(
                  v.nullable(v.boolean()),
                  v.description(
                    'If set to true, changes to employee data will be reflected in Web Time.',
                  ),
                ),
              }),
            ),
            v.description(
              'Add or update Web Time badge number and charge rate and synchronize Web Pay and Web Time employee data.',
            ),
          ),
        ),
        workAddress: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                address1: v.pipe(
                  v.nullable(v.string()),
                  v.description('1st address line.<br  /> Max length: 40'),
                ),
                address2: v.pipe(
                  v.nullable(v.string()),
                  v.description('2nd address line. <br  /> Max length: 40'),
                ),
                city: v.pipe(v.nullable(v.string()), v.description('City.<br  /> Max length: 40')),
                country: v.pipe(
                  v.nullable(v.string()),
                  v.description('Country.<br  /> Max length: 30'),
                ),
                county: v.pipe(
                  v.nullable(v.string()),
                  v.description('County.<br  /> Max length: 30'),
                ),
                emailAddress: v.pipe(
                  v.nullable(v.string()),
                  v.description('Email. <br  />Max length: 50'),
                ),
                location: v.pipe(
                  v.nullable(v.string()),
                  v.description('Work Location name. <br />Max length: 50'),
                ),
                mailStop: v.pipe(
                  v.nullable(v.string()),
                  v.description('Employee mail stop.<br  /> Max length: 10'),
                ),
                mobilePhone: v.pipe(
                  v.nullable(v.string()),
                  v.description('Mobile phone number.<br  /> Max length: 20'),
                ),
                pager: v.pipe(
                  v.nullable(v.string()),
                  v.description('Employee pager number.<br  /> Max length: 20'),
                ),
                phone: v.pipe(
                  v.nullable(v.string()),
                  v.description('Phone number.<br  /> Max length: 20'),
                ),
                phoneExtension: v.pipe(
                  v.nullable(v.string()),
                  v.description('Phone number extension.<br  /> Max length: 10'),
                ),
                postalCode: v.pipe(
                  v.nullable(v.string()),
                  v.description('Postal code.<br  /> Max length: 10'),
                ),
                state: v.pipe(
                  v.nullable(v.string()),
                  v.description('State or province.<br  /> Max length: 2'),
                ),
              }),
            ),
            v.description(
              "Add or update employee's work address, phone numbers, and email. Work Location drop down field is not included.",
            ),
          ),
        ),
        workEligibility: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                alienOrAdmissionDocumentNumber: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "Employee USCIS or Admission Number. <br  /> Must be 7-10 characters and may begin with an 'A'",
                  ),
                ),
                attestedDate: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The date the I-9 Verification form was attested by Employer or Authorized representative. Common formats are *MM-DD-CCYY, CCYY-MM-DD*.',
                  ),
                ),
                countryOfIssuance: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'If Foreign Passport number is provided, provide its country of issuance. Must match Paylocity setup.<br  /> Max length: 30',
                  ),
                ),
                foreignPassportNumber: v.pipe(
                  v.nullable(v.string()),
                  v.description('Foreign Passport Number.<br  /> Max length: 50'),
                ),
                i94AdmissionNumber: v.pipe(
                  v.nullable(v.string()),
                  v.description('Form I-94 admission number.<br  /> Must be 11 numeric characters'),
                ),
                i9DateVerified: v.pipe(
                  v.nullable(v.string()),
                  v.description('Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.'),
                ),
                i9Notes: v.pipe(
                  v.nullable(v.string()),
                  v.description("Notes regarding employee's i9.<br  /> Max length: 4000"),
                ),
                isI9Verified: v.pipe(
                  v.nullable(v.boolean()),
                  v.description('Indicates if employee I9 is verified.'),
                ),
                isSsnVerified: v.pipe(
                  v.nullable(v.boolean()),
                  v.description('Indicates if employee SSN is verified.'),
                ),
                ssnDateVerified: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The date of employer verification of employee SSN. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  ),
                ),
                ssnNotes: v.pipe(
                  v.nullable(v.string()),
                  v.description("Notes regarding employee's SSN.<br  /> Max length: 4000"),
                ),
                visaType: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee Visa type. Must match one of the system coded values.<br  /> Max length: 100',
                  ),
                ),
                workAuthorization: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Employee work authorization. Must match one of the system coded values.<br  /> Max length: 100',
                  ),
                ),
                workUntil: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'End date of employee work eligibility.  Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                  ),
                ),
              }),
            ),
            v.description('Add or update I-9 work authorization information.'),
          ),
        ),
      }),
    ),
  putV2CompaniesCompanyIdEmployeesEmployeeIdAdditionalRates: oc
    .route({
      method: 'PUT',
      path: '/v2/companies/{companyId}/employees/{employeeId}/additionalRates',
      tags: ['Additional Rates'],
      summary: 'Add/update additional rates',
      description:
        'Sends new or updated employee additional rates information directly to Web Pay.',
      successDescription: 'Successfully added or updated',
    })
    .input(
      v.object({
        companyId: v.string(),
        employeeId: v.string(),
        changeReason: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Not required. If populated, must match one of the system coded values available in the Additional Rates Change Reason drop down.<br />',
            ),
          ),
        ),
        costCenter1: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 1 drop down. This cell must be in a text format.<br />',
            ),
          ),
        ),
        costCenter2: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 2 drop down. This cell must be in a text format.<br />',
            ),
          ),
        ),
        costCenter3: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 3 drop down. This cell must be in a text format.<br />',
            ),
          ),
        ),
        effectiveDate: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Required. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />'),
          ),
        ),
        endCheckDate: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Not required. Must match one of the system coded check dates available in the Additional Rates End Check Date drop down. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
            ),
          ),
        ),
        job: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Not required. If populated, must match one of the system coded values available in the Additional Rates Job drop down.<br />',
            ),
          ),
        ),
        rate: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              'Required. Enter dollar amount that corresponds to the Per selection.<br />',
            ),
          ),
        ),
        rateCode: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Required. If populated, must match one of the system coded values available in the Additional Rates Rate Code drop down.<br />',
            ),
          ),
        ),
        rateNotes: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Not required.<br  />Max length: 4000<br />'),
          ),
        ),
        ratePer: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Required. Valid values are HOUR or WEEK.<br />'),
          ),
        ),
        shift: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Not required. If populated, must match one of the system coded values available in the Additional Rates Shift drop down.<br />',
            ),
          ),
        ),
      }),
    ),
  putV2CompaniesCompanyIdEmployeesEmployeeIdBenefitSetup: oc
    .route({
      method: 'PUT',
      path: '/v2/companies/{companyId}/employees/{employeeId}/benefitSetup',
      tags: ['Employee Benefit Setup'],
      summary: "Add/update employee's benefit setup",
      description: 'Sends new or updated employee benefit setup information directly to Web Pay.',
      successDescription: 'Successfully added or updated',
    })
    .input(
      v.object({
        companyId: v.string(),
        employeeId: v.string(),
        benefitClass: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Benefit Class code. Values are configured in Web Pay Company > Setup > Benefits > Classes.<br  />Max length: 30',
            ),
          ),
        ),
        benefitClassEffectiveDate: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Date when Benefit Class takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
            ),
          ),
        ),
        benefitSalary: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Salary used to configure benefits.<br  />Decimal(12,2)'),
          ),
        ),
        benefitSalaryEffectiveDate: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Date when Benefit Salary takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
            ),
          ),
        ),
        doNotApplyAdministrativePeriod: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Applicable only for HR Enhanced clients and Benefit Classes with ACA Employment Type of Full Time.',
            ),
          ),
        ),
        isMeasureAcaEligibility: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Only valid for HR Enhanced clients and Benefit Classes that are ACA Employment Type of Full Time.',
            ),
          ),
        ),
      }),
    ),
  getV2CompaniesCompanyIdEmployeesEmployeeIdDirectDeposit: oc
    .route({
      method: 'GET',
      path: '/v2/companies/{companyId}/employees/{employeeId}/directDeposit',
      tags: ['Direct Deposit'],
      summary: 'Get All Direct Deposit',
      description:
        'Get All Direct Deposit returns main direct deposit and all additional direct depositsfor the selected employee.',
      successDescription: 'Successfully Retrieved',
    })
    .input(v.object({ companyId: v.string(), employeeId: v.string() }))
    .output(v.array(DirectDepositSchema)),
  getV2CompaniesCompanyIdEmployeesEmployeeIdEarnings: oc
    .route({
      method: 'GET',
      path: '/v2/companies/{companyId}/employees/{employeeId}/earnings',
      tags: ['Earnings'],
      summary: 'Get All Earnings',
      description: 'Get All Earnings returns all earnings for the selected employee.',
      successDescription: 'Successfully retrieved',
    })
    .input(v.object({ companyId: v.string(), employeeId: v.string() }))
    .output(v.array(EarningSchema)),
  putV2CompaniesCompanyIdEmployeesEmployeeIdEarnings: oc
    .route({
      method: 'PUT',
      path: '/v2/companies/{companyId}/employees/{employeeId}/earnings',
      tags: ['Earnings'],
      summary: 'Add/Update Earning',
      description:
        'Add/Update Earning API sends new or updated employee earnings information directly to Web Pay.',
      successDescription: 'Successfully added or updated',
    })
    .input(
      v.object({
        companyId: v.string(),
        employeeId: v.string(),
        agency: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Third-party agency associated with earning. Must match Company setup.<br  />Max length: 10',
            ),
          ),
        ),
        amount: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              'Value that matches CalculationCode to add to gross wages. For percentage (%), enter whole number (10 = 10%).  <br  />Decimal(12,2)',
            ),
          ),
        ),
        annualMaximum: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              'Year to Date dollar amount not to be exceeded for an earning in the calendar year. Used only with company driven maximums. <br  />Decimal(12,2)',
            ),
          ),
        ),
        calculationCode: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Defines how earnings are calculated. Common values are *% (percentage of gross), flat (flat dollar amount)*. Defaulted to the Company setup calcCode for earning. <br  />Max length: 20',
            ),
          ),
        ),
        costCenter1: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Cost Center associated with earning. Must match Company setup.<br  /> Max length: 10',
            ),
          ),
        ),
        costCenter2: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Cost Center associated with earning. Must match Company setup.<br  /> Max length: 10',
            ),
          ),
        ),
        costCenter3: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Cost Center associated with earning. Must match Company setup.<br  /> Max length: 10',
            ),
          ),
        ),
        earningCode: v.pipe(
          v.nullable(v.string()),
          v.description('Earning code. Must match Company setup. <br  />Max length: 10'),
        ),
        effectiveDate: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Date earning is active. Defaulted to run date or check date based on Company setup. Common formats are MM-DD-CCYY, CCYY-MM-DD.',
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Stop date of an earning. Common formats are MM-DD-CCYY, CCYY-MM-DD.'),
          ),
        ),
        frequency: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Needed if earning is applied differently from the payroll frequency (one time earning for example).<br  /> Max length: 5',
            ),
          ),
        ),
        goal: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              'Dollar amount. The employee earning will stop when the goal amount is reached.<br  /> Decimal(12,2)',
            ),
          ),
        ),
        hoursOrUnits: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              'The value is used in conjunction with the Rate field. When entering Group Term Life Insurance (GTL), it should contain the full amount of the group term life insurance policy. <br  /> Decimal(12,2)',
            ),
          ),
        ),
        isSelfInsured: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Used for ACA. If not entered, defaulted to Company earning setup.'),
          ),
        ),
        jobCode: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Job code associated with earnings. Must match Company setup.<br  /> Max length: 20',
            ),
          ),
        ),
        miscellaneousInfo: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Information to print on the check stub if agency is set up for this earning. <br  />Max length: 50',
            ),
          ),
        ),
        paidTowardsGoal: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Amount already paid to employee toward goal. <br  /> Decimal(12,2)'),
          ),
        ),
        payPeriodMaximum: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              'Maximum amount of the earning on a single paycheck. <br  /> Decimal(12,2)',
            ),
          ),
        ),
        payPeriodMinimum: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              'Minimum amount of the earning on a single paycheck. <br  /> Decimal(12,2)',
            ),
          ),
        ),
        rate: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              'Rate is used in conjunction with the hoursOrUnits field. <br  /> Decimal(12,2)',
            ),
          ),
        ),
        rateCode: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Rate Code applies to additional pay rates entered for an employee. Must match Company setup. <br  /> Max length: 10',
            ),
          ),
        ),
        startDate: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Start date of an earning based on payroll calendar. Common formats are MM-DD-CCYY, CCYY-MM-DD.',
          ),
        ),
      }),
    ),
  getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCode: oc
    .route({
      method: 'GET',
      path: '/v2/companies/{companyId}/employees/{employeeId}/earnings/{earningCode}',
      tags: ['Earnings'],
      summary: 'Get Earnings by Earning Code',
      description:
        'Get Earnings returns all earnings with the provided earning code for the selected employee.',
      successDescription: 'Successfully retrieved',
    })
    .input(v.object({ companyId: v.string(), employeeId: v.string(), earningCode: v.string() }))
    .output(v.array(EarningSchema)),
  getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDate: oc
    .route({
      method: 'GET',
      path: '/v2/companies/{companyId}/employees/{employeeId}/earnings/{earningCode}/{startDate}',
      tags: ['Earnings'],
      summary: 'Get Earning by Earning Code and Start Date',
      description:
        'Get Earnings returns the single earning with the provided earning code and start date for the selected employee.',
      successDescription: 'Successfully retrieved',
    })
    .input(
      v.object({
        companyId: v.string(),
        employeeId: v.string(),
        earningCode: v.string(),
        startDate: v.string(),
      }),
    )
    .output(EarningSchema),
  deleteV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDate: oc
    .route({
      method: 'DELETE',
      path: '/v2/companies/{companyId}/employees/{employeeId}/earnings/{earningCode}/{startDate}',
      tags: ['Earnings'],
      summary: 'Delete Earning by Earning Code and Start Date',
      description: 'Delete Earning by Earning Code and Start Date',
      successStatus: 204,
      successDescription: 'Successfully deleted',
    })
    .input(
      v.object({
        companyId: v.string(),
        employeeId: v.string(),
        earningCode: v.string(),
        startDate: v.string(),
      }),
    ),
  putV2CompaniesCompanyIdEmployeesEmployeeIdEmergencyContacts: oc
    .route({
      method: 'PUT',
      path: '/v2/companies/{companyId}/employees/{employeeId}/emergencyContacts',
      tags: ['Emergency Contacts'],
      summary: 'Add/update emergency contacts',
      description: 'Sends new or updated employee emergency contacts directly to Web Pay.',
      successDescription: 'Successfully added or updated',
    })
    .input(
      v.object({
        companyId: v.string(),
        employeeId: v.string(),
        address1: v.optional(v.pipe(v.nullable(v.string()), v.description('1st address line.'))),
        address2: v.optional(v.pipe(v.nullable(v.string()), v.description('2nd address line.'))),
        city: v.optional(v.pipe(v.nullable(v.string()), v.description('City.'))),
        country: v.optional(v.pipe(v.nullable(v.string()), v.description('County.'))),
        county: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Country.  Must be a valid 3 character country code.  Common values are *USA* (United States), *CAN* (Canada).',
            ),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Contact email.  Must be valid email address format.'),
          ),
        ),
        firstName: v.pipe(
          v.nullable(v.string()),
          v.description('Required. Contact first name. <br  />Max length: 40'),
        ),
        homePhone: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Contact Home Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
            ),
          ),
        ),
        lastName: v.pipe(
          v.nullable(v.string()),
          v.description('Required. Contact last name. <br  />Max length: 40'),
        ),
        mobilePhone: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Contact Mobile Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
            ),
          ),
        ),
        notes: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Notes. <br  />Max length: 1000')),
        ),
        pager: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Contact Pager.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
            ),
          ),
        ),
        primaryPhone: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Required. Contact primary phone type.  Must match Company setup.  Valid  values are H (Home), M (Mobile), P (Pager), W (Work)',
            ),
          ),
        ),
        priority: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Required. Contact priority. Valid values are *P* (Primary) or *S* (Secondary).',
            ),
          ),
        ),
        relationship: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Required. Contact relationship.  Must match Company setup.  Common values are Spouse, Mother, Father.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'State or Province.  If U.S. address, must be valid 2 character state code.  Common values are *IL* (Illinois), *CA* (California).',
            ),
          ),
        ),
        syncEmployeeInfo: v.optional(
          v.pipe(v.boolean(), v.description('Valid values are *true* or *false*.')),
        ),
        workExtension: v.optional(v.pipe(v.nullable(v.string()), v.description('Work Extension.'))),
        workPhone: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Contact Work Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
            ),
          ),
        ),
        zip: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Postal code.  If U.S. address, must be a valid zip code.'),
          ),
        ),
      }),
    ),
  getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxes: oc
    .route({
      method: 'GET',
      path: '/v2/companies/{companyId}/employees/{employeeId}/localTaxes',
      tags: ['Local Taxes'],
      summary: 'Get all local taxes',
      description: 'Returns all local taxes for the selected employee.',
      successDescription: 'Successfully retrieved',
    })
    .input(v.object({ companyId: v.string(), employeeId: v.string() }))
    .output(v.array(LocalTaxSchema)),
  postV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxes: oc
    .route({
      method: 'POST',
      path: '/v2/companies/{companyId}/employees/{employeeId}/localTaxes',
      tags: ['Local Taxes'],
      summary: 'Add new local tax',
      description: 'Sends new employee local tax information directly to Web Pay.',
      successStatus: 201,
      successDescription: 'Successfully added',
    })
    .input(
      v.object({
        companyId: v.string(),
        employeeId: v.string(),
        exemptions: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Local tax exemptions value.<br  />Decimal (12,2)'),
          ),
        ),
        exemptions2: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Local tax exemptions 2 value.<br  />Decimal (12,2)'),
          ),
        ),
        filingStatus: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Employee local tax filing status. Must match specific local tax setup. <br  /> Max length: 50',
            ),
          ),
        ),
        residentPSD: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Resident PSD (political subdivision code) applicable in PA. Must match Company setup.<br  /> Max length: 9',
            ),
          ),
        ),
        taxCode: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Local tax code.<br  />Max length: 50')),
        ),
        workPSD: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Work location PSD. Must match Company setup. <br  /> Max length: 9'),
          ),
        ),
      }),
    ),
  getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCode: oc
    .route({
      method: 'GET',
      path: '/v2/companies/{companyId}/employees/{employeeId}/localTaxes/{taxCode}',
      tags: ['Local Taxes'],
      summary: 'Get local taxes by tax code',
      description: 'Returns all local taxes with the provided tax code for the selected employee.',
      successDescription: 'Successfully retrieved',
    })
    .input(v.object({ companyId: v.string(), employeeId: v.string(), taxCode: v.string() }))
    .output(v.array(LocalTaxSchema)),
  deleteV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCode: oc
    .route({
      method: 'DELETE',
      path: '/v2/companies/{companyId}/employees/{employeeId}/localTaxes/{taxCode}',
      tags: ['Local Taxes'],
      summary: 'Delete local tax by tax code',
      description: 'Delete local tax by tax code',
      successStatus: 204,
      successDescription: 'Successfully deleted',
    })
    .input(v.object({ companyId: v.string(), employeeId: v.string(), taxCode: v.string() })),
  putV2CompaniesCompanyIdEmployeesEmployeeIdNonprimaryStateTax: oc
    .route({
      method: 'PUT',
      path: '/v2/companies/{companyId}/employees/{employeeId}/nonprimaryStateTax',
      tags: ['Non-Primary State Tax'],
      summary: 'Add/update non-primary state tax',
      description:
        'Sends new or updated employee non-primary state tax information directly to Web Pay.',
      successDescription: 'Successfully added or updated',
    })
    .input(
      v.object({
        companyId: v.string(),
        employeeId: v.string(),
        amount: v.optional(
          v.pipe(v.nullable(v.number()), v.description('State tax code.<br  /> Max length: 50')),
        ),
        deductionsAmount: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
            ),
          ),
        ),
        dependentsAmount: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
            ),
          ),
        ),
        exemptions: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('State tax exemptions value.<br  />Decimal (12,2)'),
          ),
        ),
        exemptions2: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('State tax exemptions 2 value.<br  />Decimal (12,2)'),
          ),
        ),
        filingStatus: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
            ),
          ),
        ),
        higherRate: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
            ),
          ),
        ),
        otherIncomeAmount: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
            ),
          ),
        ),
        percentage: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('State Tax percentage. <br  />Decimal (12,2)'),
          ),
        ),
        reciprocityCode: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Non-primary state tax reciprocity code.<br  /> Max length: 50'),
          ),
        ),
        specialCheckCalc: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
            ),
          ),
        ),
        taxCalculationCode: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
            ),
          ),
        ),
        taxCode: v.optional(
          v.pipe(v.nullable(v.string()), v.description('State tax code.<br  /> Max length: 50')),
        ),
        w4FormYear: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The state W4 form year <br  />Integer'),
          ),
        ),
      }),
    ),
  getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYear: oc
    .route({
      method: 'GET',
      path: '/v2/companies/{companyId}/employees/{employeeId}/paystatement/details/{year}',
      tags: ['PayStatements'],
      summary: 'Get employee pay statement details data for the specified year.',
      description:
        'Get pay statement details API will return employee pay statement details data currently available in Web Pay for the specified year.',
      successDescription: 'Successfully Retrieved',
    })
    .input(
      v.object({
        companyId: v.string(),
        employeeId: v.string(),
        year: v.string(),
        pagesize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pagenumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        includetotalcount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        codegroup: v.optional(v.string()),
      }),
    )
    .output(v.array(PayStatementDetailsSchema)),
  getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearCheckDate: oc
    .route({
      method: 'GET',
      path: '/v2/companies/{companyId}/employees/{employeeId}/paystatement/details/{year}/{checkDate}',
      tags: ['PayStatements'],
      summary: 'Get employee pay statement details data for the specified year and check date.',
      description:
        'Get pay statement details API will return employee pay statement detail data currently available in Web Pay for the specified year and check date.',
      successDescription: 'Successfully Retrieved',
    })
    .input(
      v.object({
        companyId: v.string(),
        employeeId: v.string(),
        year: v.string(),
        checkDate: v.string(),
        pagesize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pagenumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        includetotalcount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        codegroup: v.optional(v.string()),
      }),
    )
    .output(v.array(PayStatementDetailsSchema)),
  getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYear: oc
    .route({
      method: 'GET',
      path: '/v2/companies/{companyId}/employees/{employeeId}/paystatement/summary/{year}',
      tags: ['PayStatements'],
      summary: 'Get employee pay statement summary data for the specified year.',
      description:
        'Get pay statement summary API will return employee pay statement summary data currently available in Web Pay for the specified year.',
      successDescription: 'Successfully Retrieved',
    })
    .input(
      v.object({
        companyId: v.string(),
        employeeId: v.string(),
        year: v.string(),
        pagesize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pagenumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        includetotalcount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        codegroup: v.optional(v.string()),
      }),
    )
    .output(v.array(PayStatementSummarySchema)),
  getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearCheckDate: oc
    .route({
      method: 'GET',
      path: '/v2/companies/{companyId}/employees/{employeeId}/paystatement/summary/{year}/{checkDate}',
      tags: ['PayStatements'],
      summary: 'Get employee pay statement summary data for the specified year and check date.',
      description:
        'Get pay statement summary API will return employee pay statement summary data currently available in Web Pay for the specified year and check date.',
      successDescription: 'Successfully Retrieved',
    })
    .input(
      v.object({
        companyId: v.string(),
        employeeId: v.string(),
        year: v.string(),
        checkDate: v.string(),
        pagesize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pagenumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        includetotalcount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        codegroup: v.optional(v.string()),
      }),
    )
    .output(v.array(PayStatementSummarySchema)),
  putV2CompaniesCompanyIdEmployeesEmployeeIdPrimaryStateTax: oc
    .route({
      method: 'PUT',
      path: '/v2/companies/{companyId}/employees/{employeeId}/primaryStateTax',
      tags: ['Primary State Tax'],
      summary: 'Add/update primary state tax',
      description:
        'Sends new or updated employee primary state tax information directly to Web Pay.',
      successDescription: 'Successfully added or updated',
    })
    .input(
      v.object({
        companyId: v.string(),
        employeeId: v.string(),
        amount: v.optional(
          v.pipe(v.nullable(v.number()), v.description('State tax code.<br  /> Max length: 50')),
        ),
        deductionsAmount: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
            ),
          ),
        ),
        dependentsAmount: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
            ),
          ),
        ),
        exemptions: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('State tax exemptions value.<br  />Decimal (12,2)'),
          ),
        ),
        exemptions2: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('State tax exemptions 2 value.<br  />Decimal (12,2)'),
          ),
        ),
        filingStatus: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
            ),
          ),
        ),
        higherRate: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
            ),
          ),
        ),
        otherIncomeAmount: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
            ),
          ),
        ),
        percentage: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('State Tax percentage. <br  />Decimal (12,2)'),
          ),
        ),
        specialCheckCalc: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
            ),
          ),
        ),
        taxCalculationCode: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
            ),
          ),
        ),
        taxCode: v.optional(
          v.pipe(v.nullable(v.string()), v.description('State tax code.<br  /> Max length: 50')),
        ),
        w4FormYear: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The state W4 form year <br  />Integer'),
          ),
        ),
      }),
    ),
  getV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedata: oc
    .route({
      method: 'GET',
      path: '/v2/companies/{companyId}/employees/{employeeId}/sensitivedata',
      tags: ['Sensitive Data'],
      summary: 'Get sensitive data',
      description: 'Gets employee sensitive data information directly from Web Pay.',
      successDescription: 'Successfully Retrieved',
    })
    .input(v.object({ companyId: v.string(), employeeId: v.string() }))
    .output(v.array(SensitiveDataSchema)),
  putV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedata: oc
    .route({
      method: 'PUT',
      path: '/v2/companies/{companyId}/employees/{employeeId}/sensitivedata',
      tags: ['Sensitive Data'],
      summary: 'Add/update sensitive data',
      description: 'Sends new or updated employee sensitive data information directly to Web Pay.',
      successDescription: 'Successfully added or updated',
    })
    .input(
      v.object({
        companyId: v.string(),
        employeeId: v.string(),
        disability: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                disability: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "Description of employee's disability or accommodation.<br  />Max length: 50",
                  ),
                ),
                disabilityClassifications: v.pipe(
                  v.array(
                    v.pipe(
                      v.partial(
                        v.object({
                          classification: v.pipe(
                            v.nullable(v.string()),
                            v.description(
                              'Indicates the type of disability. This field is only allowed if hasDisability is set to 1=Yes. Values include:<br  /><br  />Auditory<br  />Cognitive, learning, and neurological<br  />Physical<br  />Speech<br  />Vision<br  />Prefer not to say<br  /><br  />Valid values can be obtained from Company Codes endpoint, codeResource = disabilityClassification',
                            ),
                          ),
                        }),
                      ),
                      v.description('The disabilty classifications model'),
                    ),
                  ),
                  v.description("Add or update employee's disability classifications"),
                ),
                hasDisability: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Indicates if the employee has a disability. Values include:<br  /><br  />0 = No<br  />1 = Yes<br  />2 = Prefer not to say',
                  ),
                ),
              }),
            ),
            v.description('Add or update disability data.'),
          ),
        ),
        ethnicity: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                ethnicRacialIdentities: v.pipe(
                  v.array(
                    v.pipe(
                      v.partial(
                        v.object({
                          description: v.pipe(
                            v.nullable(v.string()),
                            v.description(
                              "Employee's preferred or chosen ethnicity or race.<br  />Max length: 40.",
                            ),
                          ),
                        }),
                      ),
                      v.description('The ethnic racial identity model'),
                    ),
                  ),
                  v.description('Add or update Ethnic Racial Identity'),
                ),
                ethnicity: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "Employee's legal ethnicity or race.<br  />A = Asian<br  />B = Black<br  />H = Hispanic<br  />I = American Indian<br  />N = Native Hawaiian or Pacific Islander<br  />T = Two or More Races<br  />W = White<br  /><br  />Valid values can be obtained from Company Codes endpoint, codeResource = ethnicity",
                  ),
                ),
              }),
            ),
            v.description('Add or update ethnicity data.'),
          ),
        ),
        gender: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                displayPronouns: v.pipe(
                  v.nullable(v.boolean()),
                  v.description(
                    "Specifies whether employee's preferred pronouns will be displayed to co-workers in Community, Directory, etc. Values include:<br  /><br  />0 = No<br  />1 = Yes",
                  ),
                ),
                genderIdentityDescription: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "Employee's preferred or chosen gender identification.<br  />Max length: 40",
                  ),
                ),
                identifyAsLegalGender: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "Employee's self-identification of legal gender. Numerical values include:<br  /><br  />0 = No<br  />1 = Yes<br  />2 = Prefer not to say",
                  ),
                ),
                legalGender: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "Employee's legal gender. Values include:<br  /><br  />M = Male<br  />F = Female<br  /><br  />Valid values can be obtained from Company Codes endpoint, codeResource = legalGender",
                  ),
                ),
                pronouns: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "Employee's preferred or chosen pronouns. Values include:<br  /><br  />He / Him / His<br  />She / Her / Hers<br  />They / Them / Theirs<br  />Prefer not to say<br  /><br  />Valid values can be obtained from Company Codes endpoint, codeResource = preferredPronouns",
                  ),
                ),
                sexualOrientation: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "Employee's self-identification of sexual orientation. Values may include values below. Additionally, any custom value may be provided.<br  /><br  />Asexual<br  />Gay / Lesbian<br  />Heterosexual / Straight<br  />Pansexual<br  />Queer<br  />Bisexual<br  />Prefer not to say",
                  ),
                ),
              }),
            ),
            v.description('Add or update gender data.'),
          ),
        ),
        veteran: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                isVeteran: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Indicates if the employee is a veteran.  Values include:<br  /><br  />0 = No<br  />1 = Yes<br  />2 = Prefer not to say',
                  ),
                ),
                veteran: v.pipe(
                  v.nullable(v.string()),
                  v.description("Employee's Veteran Notes<br  />Max length: 50"),
                ),
              }),
            ),
            v.description('Add or update veteran data.'),
          ),
        ),
      }),
    ),
  getV2CompaniesCompanyIdOpenapi: oc
    .route({
      method: 'GET',
      path: '/v2/companies/{companyId}/openapi',
      tags: ['Company-Specific Schema'],
      summary: 'Get Company-Specific Open API Documentation',
      description:
        "The company-specific Open API endpoint allows the client to GET an Open API document for the Paylocity API that is customized with company-specific resource schemas. These customized resource schemas define certain properties as enumerations of pre-defined values that correspond to the company's setup with Web Pay. The customized schemas also indicate which properties are required by the company within Web Pay.<br  />To learn more about Open API, click [here](https://www.openapis.org/)",
      successDescription: 'Successfully retrieved',
    })
    .input(v.object({ companyId: v.string() })),
  postV2CredentialsSecrets: oc
    .route({
      method: 'POST',
      path: '/v2/credentials/secrets',
      tags: ['Client Credentials'],
      summary: 'Obtain new client secret.',
      description:
        'Obtain new client secret for Paylocity-issued client id. See Setup section for details.',
      successDescription: 'Successfully added',
    })
    .input(AddClientSecretSchema)
    .output(v.array(ClientCredentialsResponseSchema)),
  postV2WeblinkstagingCompaniesCompanyIdEmployeesNewemployees: oc
    .route({
      method: 'POST',
      path: '/v2/weblinkstaging/companies/{companyId}/employees/newemployees',
      tags: ['Employee Staging'],
      summary: 'Add new employee to Web Link',
      description:
        'Add new employee to Web Link will send partially completed or potentially erroneous new hire record to Web Link, where it can be corrected and competed by company administrator or authorized Paylocity Service Bureau employee.',
      successStatus: 201,
      successDescription: 'Successfully Added',
    })
    .input(
      v.object({
        companyId: v.string(),
        additionalDirectDeposit: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.strictObject({
                      accountNumber: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Account number, entered without special characters and spaces. <br  />Max length: 17<br />',
                        ),
                      ),
                      accountType: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1<br />',
                        ),
                      ),
                      amount: v.pipe(
                        v.nullable(v.number()),
                        v.description(
                          'Amount value to be deposited to the account.<br  />Decimal (12,2)<br />',
                        ),
                      ),
                      amountType: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Amount type to indicate the context of the amount. Common values are *F* (FLAT), *F-* (Net Minus), *P* (Percent). <br  /> Max length: 5<br />',
                        ),
                      ),
                      isSkipPreNote: v.pipe(
                        v.nullable(v.boolean()),
                        v.description('Indicates if account will not pre-note.<br />'),
                      ),
                      preNoteDate: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
                        ),
                      ),
                      routingNumber: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9<br />',
                        ),
                      ),
                    }),
                  ),
                  v.description('The additional direct deposit model'),
                ),
              ),
              v.maxLength(4),
            ),
            v.description(
              'Add up to 19 direct deposit accounts in addition to the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay and replace with information provided on the request. GET API will not return direct deposit data.',
            ),
          ),
        ),
        benefitSetup: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.strictObject({
                      benefitClass: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Benefit Class code. Values are configured in Web Pay Company > Setup > Benefits > Classes.<br  />Max length: 30',
                        ),
                      ),
                      benefitClassEffectiveDate: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Date when Benefit Class takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                        ),
                      ),
                      benefitSalary: v.pipe(
                        v.nullable(v.number()),
                        v.description('Salary used to configure benefits.<br  />Decimal(12,2)'),
                      ),
                      benefitSalaryEffectiveDate: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Date when Benefit Salary takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                        ),
                      ),
                      doNotApplyAdministrativePeriod: v.pipe(
                        v.nullable(v.boolean()),
                        v.description(
                          'Applicable only for ACA Enhanced clients and Benefit Classes with ACA Employment Type of Full Time.',
                        ),
                      ),
                      isMeasureAcaEligibility: v.pipe(
                        v.nullable(v.boolean()),
                        v.description(
                          'Only valid for ACA Enhanced clients and Benefit Classes that are ACA Employment Type of Full Time.',
                        ),
                      ),
                    }),
                  ),
                  v.description('The benefit setup model'),
                ),
              ),
              v.maxLength(1),
            ),
            v.description(
              'Add setup values used for employee benefits integration, insurance plan settings, and ACA reporting.',
            ),
          ),
        ),
        birthDate: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Employee birthdate. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.'),
          ),
        ),
        customBooleanFields: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.strictObject({
                    category: v.pipe(
                      v.literal('PayrollAndHR'),
                      v.description(
                        "The custom field category.  Acceptable value is 'PayrollAndHR'.",
                      ),
                    ),
                    label: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
                      ),
                    ),
                    value: v.pipe(
                      v.nullable(v.boolean()),
                      v.description('The custom boolean field value.'),
                    ),
                  }),
                  v.description(''),
                ),
              ),
              v.maxLength(8),
            ),
            v.description('Up to 8 custom fields of boolean (checkbox) type value.'),
          ),
        ),
        customDateFields: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.strictObject({
                    category: v.pipe(
                      v.literal('PayrollAndHR'),
                      v.description(
                        "The custom field category.  Acceptable value is 'PayrollAndHR'.",
                      ),
                    ),
                    label: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
                      ),
                    ),
                    value: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The custom date field value.  Common formats include MM-DD-CCYY, CCYY-MM-DD.',
                      ),
                    ),
                  }),
                  v.description(''),
                ),
              ),
              v.maxLength(8),
            ),
            v.description('Up to 8 custom fields of the date type value.'),
          ),
        ),
        customDropDownFields: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.strictObject({
                    category: v.pipe(
                      v.literal('PayrollAndHR'),
                      v.description(
                        "The custom field category.  Acceptable value is 'PayrollAndHR'.",
                      ),
                    ),
                    label: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
                      ),
                    ),
                    value: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The custom dropdown field value.  Values are configured in Web Pay Company > Setup > List Values > Lookup Values > Custom Fields: PayrollAndHR.  Max length: 10.',
                      ),
                    ),
                  }),
                  v.description(''),
                ),
              ),
              v.maxLength(8),
            ),
            v.description('Up to 8 custom fields of the dropdown type value.'),
          ),
        ),
        customNumberFields: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.strictObject({
                    category: v.pipe(
                      v.literal('PayrollAndHR'),
                      v.description(
                        "The custom field category.  Acceptable value is 'PayrollAndHR'.",
                      ),
                    ),
                    label: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
                      ),
                    ),
                    value: v.pipe(
                      v.nullable(v.number()),
                      v.description('The custom number field value.  Decimal (18,6).'),
                    ),
                  }),
                  v.description(''),
                ),
              ),
              v.maxLength(8),
            ),
            v.description('Up to 8 custom fields of numeric type value.'),
          ),
        ),
        customTextFields: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.strictObject({
                    category: v.pipe(
                      v.literal('PayrollAndHR'),
                      v.description(
                        "The custom field category.  Acceptable value is 'PayrollAndHR'.",
                      ),
                    ),
                    label: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
                      ),
                    ),
                    value: v.pipe(
                      v.nullable(v.string()),
                      v.description('The custom text field value.  Max length: 255.'),
                    ),
                  }),
                  v.description(''),
                ),
              ),
              v.maxLength(8),
            ),
            v.description('Up to 8 custom fields of text type value.'),
          ),
        ),
        departmentPosition: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.strictObject({
                      changeReason: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Employee department/position change reason. Must match Company setup. <br  />Max length: 15',
                        ),
                      ),
                      clockBadgeNumber: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Employee clock badge number. Defaults to employeeId. <br  />Max length: 10',
                        ),
                      ),
                      costCenter1: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
                        ),
                      ),
                      costCenter2: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
                        ),
                      ),
                      costCenter3: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
                        ),
                      ),
                      effectiveDate: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'The date the position takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                        ),
                      ),
                      employeeType: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Employee current employment type. Common values *RFT (Regular Full Time), RPT (Regular Part Time), SNL (Seasonal), TFT (Temporary Full Time), TPT (Temporary Part Time)*. <br  />Max length: 10',
                        ),
                      ),
                      equalEmploymentOpportunityClass: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Values are configured in Company > Setup > HR > EEO Classes.<br  /> Max length: 10',
                        ),
                      ),
                      isMinimumWageExempt: v.pipe(
                        v.nullable(v.boolean()),
                        v.description('Indicates if employee is exempt from minimum wage.'),
                      ),
                      isOvertimeExempt: v.pipe(
                        v.nullable(v.boolean()),
                        v.description('Indicates if employee is exempt from overtime.'),
                      ),
                      isSupervisorReviewer: v.pipe(
                        v.nullable(v.boolean()),
                        v.description('Indicates if employee is a supervisor or reviewer.'),
                      ),
                      isUnionDuesCollected: v.pipe(
                        v.nullable(v.boolean()),
                        v.description('Indicates if union dues are collected.'),
                      ),
                      isUnionInitiationCollected: v.pipe(
                        v.nullable(v.boolean()),
                        v.description('Indicates if initiations fees are collected.'),
                      ),
                      jobTitle: v.pipe(
                        v.nullable(v.string()),
                        v.description('Employee current job title. <br  />Max length: 50'),
                      ),
                      payGroup: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Employee pay group. Must match Company setup. <br  /> Max length: 20',
                        ),
                      ),
                      positionCode: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Employee position code. Must match Company setup.<br  />Max length: 20',
                        ),
                      ),
                      shift: v.pipe(
                        v.nullable(v.string()),
                        v.description('Employee work shift.<br  />Max length: 255'),
                      ),
                      supervisorCompanyNumber: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          "Supervisor's company number. Defaults to employee company number.<br  />Max length: 9",
                        ),
                      ),
                      supervisorEmployeeId: v.pipe(
                        v.nullable(v.string()),
                        v.description('EmployeeId of the supervisor. <br  />Max length: 10'),
                      ),
                      tipped: v.pipe(
                        v.nullable(v.string()),
                        v.description('Indicates if employee receives tips.'),
                      ),
                      unionAffiliationDate: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Employee union affiliation effective date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                        ),
                      ),
                      unionCode: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Employee union code. Must match Company setup. <br  />Max length: 10',
                        ),
                      ),
                      unionPosition: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Employee union position. Must match Company setup. <br  />Max length: 30',
                        ),
                      ),
                      workersCompensation: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Employee worker compensation code. Must match Company setup.<br  /> Max length: 10',
                        ),
                      ),
                    }),
                  ),
                  v.description('The Department Position model'),
                ),
              ),
              v.maxLength(1),
            ),
            v.description(
              'Add home department cost center, position, supervisor, reviewer, employment type, EEO class, pay settings, and union information.',
            ),
          ),
        ),
        disabilityDescription: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Indicates if employee has disability status.'),
          ),
        ),
        employeeId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Leave blank to have Web Pay automatically assign the next available employee ID.<br  /> Max length: 10',
            ),
          ),
        ),
        ethnicity: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Employee ethnicity.<br  /> Max length: 10'),
          ),
        ),
        federalTax: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.strictObject({
                      amount: v.pipe(
                        v.nullable(v.number()),
                        v.description('Tax amount. <br  />Decimal (12,2)'),
                      ),
                      deductionsAmount: v.pipe(
                        v.number(),
                        v.description(
                          'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
                        ),
                      ),
                      dependentsAmount: v.pipe(
                        v.number(),
                        v.description(
                          'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
                        ),
                      ),
                      exemptions: v.pipe(
                        v.nullable(v.number()),
                        v.description('Federal tax exemptions value. <br  />Decimal (12,2)'),
                      ),
                      filingStatus: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Employee federal filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
                        ),
                      ),
                      higherRate: v.pipe(
                        v.boolean(),
                        v.description(
                          'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
                        ),
                      ),
                      otherIncomeAmount: v.pipe(
                        v.number(),
                        v.description(
                          'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
                        ),
                      ),
                      percentage: v.pipe(
                        v.nullable(v.number()),
                        v.description('Tax percentage. <br  />Decimal (12,2)'),
                      ),
                      taxCalculationCode: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
                        ),
                      ),
                      w4FormYear: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The federal W4 form year <br  />Integer'),
                      ),
                    }),
                  ),
                  v.description('The Federal Tax model'),
                ),
              ),
              v.maxLength(1),
            ),
            v.description(
              'Add federal tax amount type (taxCalculationCode), amount or percentage, filing status, and exemptions.',
            ),
          ),
        ),
        firstName: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Employee first name. <br  />Max length: 40'),
          ),
        ),
        fitwExemptReason: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Reason code for FITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
            ),
          ),
        ),
        futaExemptReason: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Reason code for FUTA exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br  /> Max length: 30',
            ),
          ),
        ),
        gender: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Employee gender. Common values *M* (Male), *F* (Female). <br  />Max length: 1',
            ),
          ),
        ),
        homeAddress: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.strictObject({
                      address1: v.pipe(
                        v.nullable(v.string()),
                        v.description('1st address line.<br  /> Max length: 40'),
                      ),
                      address2: v.pipe(
                        v.nullable(v.string()),
                        v.description('2nd address line. <br  /> Max length: 40'),
                      ),
                      city: v.pipe(
                        v.nullable(v.string()),
                        v.description('City.<br  /> Max length: 40'),
                      ),
                      country: v.pipe(
                        v.nullable(v.string()),
                        v.description('Country.<br  /> Max length: 30'),
                      ),
                      county: v.pipe(
                        v.nullable(v.string()),
                        v.description('County.<br  /> Max length: 30'),
                      ),
                      emailAddress: v.pipe(
                        v.nullable(v.string()),
                        v.description('Email. <br  />Max length: 50'),
                      ),
                      mobilePhone: v.pipe(
                        v.nullable(v.string()),
                        v.description('Mobile phone number.<br  /> Max length: 12'),
                      ),
                      phone: v.pipe(
                        v.nullable(v.string()),
                        v.description('Phone number.<br  /> Max length: 12'),
                      ),
                      postalCode: v.pipe(
                        v.nullable(v.string()),
                        v.description('Postal code.<br  /> Max length: 10'),
                      ),
                      state: v.pipe(
                        v.nullable(v.string()),
                        v.description('State or province.<br  /> Max length: 2'),
                      ),
                    }),
                  ),
                  v.description('The address model'),
                ),
              ),
              v.maxLength(1),
            ),
            v.description(
              "Add employee's home address, personal phone numbers, and personal email.",
            ),
          ),
        ),
        isEmployee943: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Indicates if employee in agriculture or farming.'),
          ),
        ),
        isSmoker: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Indicates if employee is a smoker.')),
        ),
        lastName: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Employee last name. <br  />Max length: 40'),
          ),
        ),
        localTax: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.strictObject({
                      exemptions: v.pipe(
                        v.nullable(v.number()),
                        v.description('Local tax exemptions value.<br  />Decimal (12,2)'),
                      ),
                      exemptions2: v.pipe(
                        v.nullable(v.number()),
                        v.description('Local tax exemptions 2 value.<br  />Decimal (12,2)'),
                      ),
                      filingStatus: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Employee local tax filing status. Must match specific local tax setup. <br  /> Max length: 50',
                        ),
                      ),
                      residentPSD: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Resident PSD (political subdivision code) applicable in PA. Must match Company setup.<br  /> Max length: 9',
                        ),
                      ),
                      taxCode: v.pipe(
                        v.nullable(v.string()),
                        v.description('Local tax code.<br  />Max length: 50'),
                      ),
                      workPSD: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Work location PSD. Must match Company setup. <br  /> Max length: 9',
                        ),
                      ),
                    }),
                  ),
                  v.description('The Local Tax model'),
                ),
              ),
              v.maxLength(5),
            ),
            v.description(
              'Add local tax code, filing status, and exemptions including PA-PSD taxes.',
            ),
          ),
        ),
        mainDirectDeposit: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.strictObject({
                      accountNumber: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Account number, entered without special characters and spaces. <br  />Max length: 17',
                        ),
                      ),
                      accountType: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1',
                        ),
                      ),
                      isSkipPreNote: v.pipe(
                        v.nullable(v.boolean()),
                        v.description('Indicates if account will not pre-note.'),
                      ),
                      preNoteDate: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                        ),
                      ),
                      routingNumber: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9',
                        ),
                      ),
                    }),
                  ),
                  v.description('The Main Direct Deposit model'),
                ),
              ),
              v.maxLength(1),
            ),
            v.description(
              'Add the main direct deposit account. After deposits are made to any additional direct deposit accounts, the remaining net check is deposited in the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay and replace with what is provided on the request. GET API will not return direct deposit data.',
            ),
          ),
        ),
        maritalStatus: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Employee marital status. Common values *D (Divorced), M (Married), S (Single), W (Widowed)*. <br  />Max length: 10',
            ),
          ),
        ),
        medExemptReason: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Reason code for Medicare exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br  /> Max length: 30',
            ),
          ),
        ),
        middleName: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Employee middle name.<br  /> Max length: 20'),
          ),
        ),
        nonPrimaryStateTax: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.strictObject({
                      amount: v.pipe(
                        v.nullable(v.number()),
                        v.description('State tax code.<br  /> Max length: 50'),
                      ),
                      deductionsAmount: v.pipe(
                        v.number(),
                        v.description(
                          'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
                        ),
                      ),
                      dependentsAmount: v.pipe(
                        v.number(),
                        v.description(
                          'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
                        ),
                      ),
                      exemptions: v.pipe(
                        v.nullable(v.number()),
                        v.description('State tax exemptions value.<br  />Decimal (12,2)'),
                      ),
                      exemptions2: v.pipe(
                        v.nullable(v.number()),
                        v.description('State tax exemptions 2 value.<br  />Decimal (12,2)'),
                      ),
                      filingStatus: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
                        ),
                      ),
                      higherRate: v.pipe(
                        v.boolean(),
                        v.description(
                          'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
                        ),
                      ),
                      otherIncomeAmount: v.pipe(
                        v.number(),
                        v.description(
                          'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
                        ),
                      ),
                      percentage: v.pipe(
                        v.nullable(v.number()),
                        v.description('State Tax percentage. <br  />Decimal (12,2)'),
                      ),
                      reciprocityCode: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Non-primary state tax reciprocity code.<br  /> Max length: 50',
                        ),
                      ),
                      specialCheckCalc: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
                        ),
                      ),
                      taxCalculationCode: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
                        ),
                      ),
                      taxCode: v.pipe(
                        v.nullable(v.string()),
                        v.description('State tax code.<br  /> Max length: 50'),
                      ),
                      w4FormYear: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The state W4 form year <br  />Integer'),
                      ),
                    }),
                  ),
                  v.description('The Non-Primary State Tax model'),
                ),
              ),
              v.maxLength(1),
            ),
            v.description(
              'Add non-primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, supplemental check (specialCheckCalc), and reciprocity code information.',
            ),
          ),
        ),
        preferredName: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Employee preferred display name.<br  /> Max length: 20'),
          ),
        ),
        primaryPayRate: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.strictObject({
                      baseRate: v.pipe(
                        v.nullable(v.number()),
                        v.description(
                          'Employee base rate, used for Hourly employees. <br  />Decimal (12,2)',
                        ),
                      ),
                      changeReason: v.pipe(
                        v.nullable(v.string()),
                        v.description('Pay rate change reason.<br  /> Max length: 30'),
                      ),
                      defaultHours: v.pipe(
                        v.nullable(v.number()),
                        v.description(
                          'Employee default hours consistently worked. If autoPayType is set to D, employee will be paid hourly base rate for the defaultHours. <br  />Decimal (12,2)',
                        ),
                      ),
                      effectiveDate: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          "The date the employee's pay rate takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.",
                        ),
                      ),
                      isAutoPay: v.pipe(
                        v.nullable(v.boolean()),
                        v.description(
                          'If set to *True*, employee will be paid automatically using deafultHours.',
                        ),
                      ),
                      payFrequency: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Employee current pay frequency. Common values are *A (Annual), B (Bi-Weekly), D (Daily), M (Monthly), S (Semi-Monthly), Q (Quarterly), W (Weekly)*. <br  />Max length: 5',
                        ),
                      ),
                      payGrade: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Employee pay grade. Must match Company setup. <br  /> Max length: 10',
                        ),
                      ),
                      payType: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Employee pay type (rate code). Valid values are *Hourly* or *Salary*. <br  />Max length: 10',
                        ),
                      ),
                      ratePer: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Employee base rate frequency used with payType Hourly. Common values are *Hour, Week*. Default is Hour. <br  />Max length: 10',
                        ),
                      ),
                      salary: v.pipe(
                        v.nullable(v.number()),
                        v.description(
                          'Employee gross salary per pay period used with payType Salary.<br  />Decimal (12,6)',
                        ),
                      ),
                    }),
                  ),
                  v.description('The Primary Pay Rate model'),
                ),
              ),
              v.maxLength(1),
            ),
            v.description('Add hourly or salary pay rate, effective date, and pay frequency.'),
          ),
        ),
        primaryStateTax: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.strictObject({
                      amount: v.pipe(
                        v.nullable(v.number()),
                        v.description('State tax code.<br  /> Max length: 50'),
                      ),
                      deductionsAmount: v.pipe(
                        v.number(),
                        v.description(
                          'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
                        ),
                      ),
                      dependentsAmount: v.pipe(
                        v.number(),
                        v.description(
                          'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
                        ),
                      ),
                      exemptions: v.pipe(
                        v.nullable(v.number()),
                        v.description('State tax exemptions value.<br  />Decimal (12,2)'),
                      ),
                      exemptions2: v.pipe(
                        v.nullable(v.number()),
                        v.description('State tax exemptions 2 value.<br  />Decimal (12,2)'),
                      ),
                      filingStatus: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
                        ),
                      ),
                      higherRate: v.pipe(
                        v.boolean(),
                        v.description(
                          'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
                        ),
                      ),
                      otherIncomeAmount: v.pipe(
                        v.number(),
                        v.description(
                          'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
                        ),
                      ),
                      percentage: v.pipe(
                        v.nullable(v.number()),
                        v.description('State Tax percentage. <br  />Decimal (12,2)'),
                      ),
                      specialCheckCalc: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
                        ),
                      ),
                      taxCalculationCode: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
                        ),
                      ),
                      taxCode: v.pipe(
                        v.nullable(v.string()),
                        v.description('State tax code.<br  /> Max length: 50'),
                      ),
                      w4FormYear: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The state W4 form year <br  />Integer'),
                      ),
                    }),
                  ),
                  v.description('The State Tax model'),
                ),
              ),
              v.maxLength(1),
            ),
            v.description(
              'Add primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, and supplemental check (specialCheckCalc) information. Only one primary state is allowed.',
            ),
          ),
        ),
        priorLastName: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Prior last name if applicable.<br  />Max length: 40'),
          ),
        ),
        salutation: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Employee preferred salutation. <br  />Max length: 10'),
          ),
        ),
        sitwExemptReason: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Reason code for SITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
            ),
          ),
        ),
        ssExemptReason: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Reason code for Social Security exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
            ),
          ),
        ),
        ssn: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Employee social security number. Leave it blank if valid social security number not available. <br  />Max length: 11',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.strictObject({
                      adjustedSeniorityDate: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Adjusted seniority date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                        ),
                      ),
                      changeReason: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Employee status change reason. Must match Company setup.<br  /> Max length: 15',
                        ),
                      ),
                      effectiveDate: v.pipe(
                        v.nullable(v.string()),
                        v.description('Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.'),
                      ),
                      employeeStatus: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Employee current work status. Common values are *A* (Active), *L* (Leave of Absence), *T* (Terminated). <br  />Max length: 20',
                        ),
                      ),
                      hireDate: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Employee hired date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                        ),
                      ),
                      isEligibleForRehire: v.pipe(
                        v.nullable(v.boolean()),
                        v.description('Indicates if employee eligible for rehire.'),
                      ),
                    }),
                  ),
                  v.description('The employee status model'),
                ),
              ),
              v.maxLength(1),
            ),
            v.description(
              'Add employee status, change reason, effective date, and adjusted seniority date. Note that companies that are still in Implementation cannot hire future employees.',
            ),
          ),
        ),
        suffix: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Employee name suffix. Common values are *Jr, Sr, II*.<br  />Max length: 30',
            ),
          ),
        ),
        suiExemptReason: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Reason code for SUI exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
            ),
          ),
        ),
        suiState: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Employee SUI (State Unemployment Insurance) state. <br  />Max length: 2',
            ),
          ),
        ),
        taxDistributionCode1099R: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Employee 1099R distribution code. Common values are *7* (Normal Distribution), *F* (Charitable Gift Annuity). <br  />Max length: 1',
            ),
          ),
        ),
        taxForm: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Employee tax form for reporting income. Valid values are *W2, 1099M, 1099R*. Default is W2. <br  />Max length: 15',
            ),
          ),
        ),
        veteranDescription: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Indicates if employee is a veteran.')),
        ),
        webTime: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                badgeNumber: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Badge number usually issued for time and attendance system use. <br  />Max length: 50',
                  ),
                ),
                chargeRate: v.pipe(
                  v.nullable(v.number()),
                  v.description(
                    'Rate to be charged to third party for time worked by the employee. It is most commonly referenced in the Cost Center Charge, Cost Center Charge vs. Cost Reports, and the Customer Invoice time and attendance reports. <br  />Decimal (12,2)',
                  ),
                ),
                isTimeLaborEnabled: v.pipe(
                  v.nullable(v.boolean()),
                  v.description(
                    'If set to true, changes to employee data will be reflected in Web Time.',
                  ),
                ),
              }),
            ),
            v.description(
              'Add Web Time badge number and charge rate and synchronize Web Pay and Web Time employee data.',
            ),
          ),
        ),
        workAddress: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.strictObject({
                      address1: v.pipe(
                        v.nullable(v.string()),
                        v.description('1st address line.<br  /> Max length: 40'),
                      ),
                      address2: v.pipe(
                        v.nullable(v.string()),
                        v.description('2nd address line. <br  /> Max length: 40'),
                      ),
                      city: v.pipe(
                        v.nullable(v.string()),
                        v.description('City.<br  /> Max length: 40'),
                      ),
                      country: v.pipe(
                        v.nullable(v.string()),
                        v.description('Country.<br  /> Max length: 30'),
                      ),
                      county: v.pipe(
                        v.nullable(v.string()),
                        v.description('County.<br  /> Max length: 30'),
                      ),
                      emailAddress: v.pipe(
                        v.nullable(v.string()),
                        v.description('Email. <br  />Max length: 50'),
                      ),
                      mobilePhone: v.pipe(
                        v.nullable(v.string()),
                        v.description('Mobile phone number.<br  /> Max length: 12'),
                      ),
                      pager: v.pipe(
                        v.nullable(v.string()),
                        v.description('Employee pager number.<br  /> Max length: 20'),
                      ),
                      phone: v.pipe(
                        v.nullable(v.string()),
                        v.description('Phone number.<br  /> Max length: 12'),
                      ),
                      phoneExtension: v.pipe(
                        v.nullable(v.string()),
                        v.description('Phone number extension.<br  /> Max length: 10'),
                      ),
                      postalCode: v.pipe(
                        v.nullable(v.string()),
                        v.description('Postal code.<br  /> Max length: 10'),
                      ),
                      state: v.pipe(
                        v.nullable(v.string()),
                        v.description('State or province.<br  /> Max length: 2'),
                      ),
                    }),
                  ),
                  v.description('The address model'),
                ),
              ),
              v.maxLength(1),
            ),
            v.description(
              "Add employee's work address, phone numbers, and email. Work Location drop down field is not included.",
            ),
          ),
        ),
        workEligibility: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.strictObject({
                      alienOrAdmissionDocumentNumber: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          "Employee USCIS or Admission Number. <br  /> Must be 7-10 characters and may begin with an 'A'",
                        ),
                      ),
                      attestedDate: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'The date the I-9 Verification form was attested by Employer or Authorized representative. Common formats are *MM-DD-CCYY, CCYY-MM-DD*.',
                        ),
                      ),
                      countryOfIssuance: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'If Foreign Passport number is provided, provide its country of issuance. Must match Paylocity setup.<br  /> Max length: 30',
                        ),
                      ),
                      foreignPassportNumber: v.pipe(
                        v.nullable(v.string()),
                        v.description('Foreign Passport Number.<br  /> Max length: 50'),
                      ),
                      i94AdmissionNumber: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Form I-94 admission number.<br  /> Must be 11 numeric characters',
                        ),
                      ),
                      i9DateVerified: v.pipe(
                        v.nullable(v.string()),
                        v.description('Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.'),
                      ),
                      i9Notes: v.pipe(
                        v.nullable(v.string()),
                        v.description("Notes regarding employee's i9.<br  /> Max length: 4000"),
                      ),
                      isI9Verified: v.pipe(
                        v.nullable(v.boolean()),
                        v.description('Indicates if employee I9 is verified.'),
                      ),
                      isSsnVerified: v.pipe(
                        v.nullable(v.boolean()),
                        v.description('Indicates if employee SSN is verified.'),
                      ),
                      ssnDateVerified: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'The date of employer verification of employee SSN. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                        ),
                      ),
                      ssnNotes: v.pipe(
                        v.nullable(v.string()),
                        v.description("Notes regarding employee's SSN.<br  /> Max length: 4000"),
                      ),
                      visaType: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Employee Visa type. Must match one of the system coded values.<br  /> Max length: 100',
                        ),
                      ),
                      workAuthorization: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Employee work authorization. Must match one of the system coded values.<br  /> Max length: 100',
                        ),
                      ),
                      workUntil: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'End date of employee work eligibility.  Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                        ),
                      ),
                    }),
                  ),
                  v.description('The Work Eligibility model'),
                ),
              ),
              v.maxLength(1),
            ),
            v.description('Add I-9 work authorization information.'),
          ),
        ),
      }),
    )
    .output(v.array(TrackingNumberResponseSchema)),
}
