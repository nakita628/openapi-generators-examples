import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AddressSchema,
  BankAccountSchema,
  BenefitSchema,
  DeductionLinesSchema,
  DeductionObjectSchema,
  DeductionSchema,
  DeductionsSchema,
  EarningsLinesSchema,
  EarningsRateObjectSchema,
  EarningsRateSchema,
  EarningsRatesSchema,
  EarningsTemplateObjectSchema,
  EmployeeEarningsTemplatesSchema,
  EmployeeLeaveBalancesSchema,
  EmployeeLeaveObjectSchema,
  EmployeeLeaveSetupObjectSchema,
  EmployeeLeaveTypeObjectSchema,
  EmployeeLeaveTypesSchema,
  EmployeeLeavesSchema,
  EmployeeObjectSchema,
  EmployeeOpeningBalancesObjectSchema,
  EmployeePayTemplatesSchema,
  EmployeeSchema,
  EmployeeTaxObjectSchema,
  EmployeeWorkingPatternWithWorkingWeeksObjectSchema,
  EmployeeWorkingPatternsObjectSchema,
  EmployeesSchema,
  EmploymentObjectSchema,
  GrossEarningsHistorySchema,
  LeaveAccrualLinesSchema,
  LeaveEarningsLinesSchema,
  LeavePeriodSchema,
  LeavePeriodsSchema,
  LeaveTypeObjectSchema,
  LeaveTypeSchema,
  LeaveTypesSchema,
  PayRunCalendarObjectSchema,
  PayRunCalendarSchema,
  PayRunCalendarsSchema,
  PayRunObjectSchema,
  PayRunSchema,
  PayRunsSchema,
  PaySlipObjectSchema,
  PaySlipsSchema,
  PaymentLinesSchema,
  PaymentMethodObjectSchema,
  ReimbursementLinesSchema,
  ReimbursementObjectSchema,
  ReimbursementSchema,
  ReimbursementsSchema,
  SalaryAndWageObjectSchema,
  SalaryAndWagesSchema,
  SettingsSchema,
  StatutoryDeductionLinesSchema,
  StatutoryDeductionObjectSchema,
  StatutoryDeductionsSchema,
  SuperannuationLinesSchema,
  SuperannuationObjectSchema,
  SuperannuationsSchema,
  TaxCodeSchema,
  TaxLinesSchema,
  TaxSettingsSchema,
  TimesheetEarningsLinesSchema,
  TimesheetLineObjectSchema,
  TimesheetLineSchema,
  TimesheetObjectSchema,
  TimesheetSchema,
  TimesheetsSchema,
  TrackingCategoriesSchema,
  WorkingWeeksSchema,
} from './components'

export const contract = {
  getEmployees: oc
    .route({
      method: 'GET',
      path: '/Employees',
      tags: ['PayrollNz'],
      summary: 'Retrieves employees',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        filter: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(EmployeesSchema),
  postEmployees: oc
    .route({
      method: 'POST',
      path: '/Employees',
      tags: ['PayrollNz'],
      summary: 'Creates an employees',
      successDescription: 'search results matching criteria',
    })
    .input(EmployeeSchema)
    .output(EmployeeObjectSchema),
  getEmployeesEmployeeID: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}',
      tags: ['PayrollNz'],
      summary: 'Retrieves an employees using a unique employee ID',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    )
    .output(EmployeeObjectSchema),
  putEmployeesEmployeeID: oc
    .route({
      method: 'PUT',
      path: '/Employees/{EmployeeID}',
      tags: ['PayrollNz'],
      summary: 'Updates an existing employee',
      successDescription: 'successful response',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        employeeID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Xero unique identifier for the employee'),
            v.metadata({ examples: ['d90457c4-f1be-4f2e-b4e3-f766390a7e30'] }),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description('Title of the employee'),
            v.metadata({ examples: ['Mrs'] }),
          ),
        ),
        firstName: v.pipe(
          v.string(),
          v.description('First name of employee'),
          v.metadata({ examples: ['Karen'] }),
        ),
        lastName: v.pipe(
          v.string(),
          v.description('Last name of employee'),
          v.metadata({ examples: ['Jones'] }),
        ),
        dateOfBirth: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Date of birth of the employee (YYYY-MM-DD)'),
          v.metadata({ examples: ['2019-01-02'] }),
        ),
        address: AddressSchema,
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('The email address for the employee'),
            v.metadata({ examples: ['developer@me.com'] }),
          ),
        ),
        gender: v.optional(
          v.pipe(
            v.picklist(['M', 'F']),
            v.description('The employee’s gender'),
            v.metadata({ examples: ['F'] }),
          ),
        ),
        phoneNumber: v.optional(
          v.pipe(
            v.string(),
            v.description('Employee phone number'),
            v.metadata({ examples: ['415-555-1212'] }),
          ),
        ),
        startDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('Employment start date of the employee at the time it was requested'),
            v.metadata({ examples: ['2020-01-19'] }),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('Employment end date of the employee at the time it was requested'),
            v.metadata({ examples: ['2020-01-19'] }),
          ),
        ),
        payrollCalendarID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Xero unique identifier for the payroll calendar of the employee'),
          ),
        ),
        updatedDateUTC: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('UTC timestamp of last update to the employee'),
          ),
        ),
        createdDateUTC: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('UTC timestamp when the employee was created in Xero'),
          ),
        ),
        jobTitle: v.optional(
          v.pipe(
            v.string(),
            v.description("Employee's job title"),
            v.metadata({ examples: ['General Manager'] }),
          ),
        ),
        engagementType: v.optional(
          v.pipe(
            v.string(),
            v.description('Engagement type of the employee'),
            v.metadata({ examples: ['Permanent'] }),
          ),
        ),
        fixedTermEndDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('End date for an employee with a fixed-term engagement type'),
            v.metadata({ examples: ['2020-01-19'] }),
          ),
        ),
      }),
    )
    .output(EmployeeObjectSchema),
  postEmployeesEmployeeIDEmployment: oc
    .route({
      method: 'POST',
      path: '/Employees/{EmployeeID}/Employment',
      tags: ['PayrollNz'],
      summary: 'Creates an employment detail for a specific employee',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        payrollCalendarID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Xero unique identifier for the payroll calendar of the employee'),
        ),
        payRunCalendarID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Xero unique identifier for the payrun calendar for the employee (Deprecated in version 1.1.6)',
            ),
          ),
        ),
        startDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Start date of the employment (YYYY-MM-DD)'),
        ),
        engagementType: v.pipe(
          v.string(),
          v.description('Engagement type of the employee'),
          v.metadata({ examples: ['Permanent'] }),
        ),
        fixedTermEndDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('End date for an employee with a fixed-term engagement type'),
            v.metadata({ examples: ['2020-01-19'] }),
          ),
        ),
      }),
    )
    .output(EmploymentObjectSchema),
  getEmployeesEmployeeIDTax: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/Tax',
      tags: ['PayrollNz'],
      summary: 'Retrieves tax records for a specific employee',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    )
    .output(EmployeeTaxObjectSchema),
  postEmployeesEmployeeIDTax: oc
    .route({
      method: 'POST',
      path: '/Employees/{EmployeeID}/Tax',
      tags: ['PayrollNz'],
      summary: 'Updates the tax records for a specific employee',
      description:
        'Replaces the entire EmployeeTax record. This is not a partial update. Any field omitted from the request is treated as null and overwrites the stored value. To change individual fields, GET the current record, merge your changes, remove deprecated fields such as isEligibleForKiwiSaver, and POST the complete object.',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        irdNumber: v.optional(
          v.pipe(
            v.string(),
            v.description('The IRD Number.'),
            v.metadata({ examples: [111111111] }),
          ),
        ),
        taxCode: v.optional(TaxCodeSchema),
        specialTaxRatePercentage: v.optional(
          v.pipe(
            v.number(),
            v.description('Special tax rate percentage.'),
            v.metadata({ examples: [17.5] }),
          ),
        ),
        hasSpecialStudentLoanRate: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Does the employee have a special student loan rate?'),
            v.metadata({ examples: [true] }),
          ),
        ),
        specialStudentLoanRatePercentage: v.optional(
          v.pipe(
            v.number(),
            v.description('The employee student loan rate percentage.'),
            v.metadata({ examples: [2] }),
          ),
        ),
        isEligibleForKiwiSaver: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The employee eligibility for KiwiSaver. Deprecated, replaced by kiwiSaverStatus. Omit this field from POST requests.',
            ),
            v.metadata({ examples: [true], deprecated: true }),
          ),
        ),
        esctRatePercentage: v.optional(
          v.pipe(
            v.number(),
            v.description('Employer superannuation contribution tax rate.'),
            v.metadata({ examples: [1] }),
          ),
        ),
        kiwiSaverContributions: v.optional(
          v.pipe(
            v.picklist([
              'MakeContributions',
              'OptOut',
              'OnAContributionsHoliday',
              'OnASavingsSuspension',
              'NotCurrentlyAKiwiSaverMember',
            ]),
            v.description(
              "Contribution Option which can be 'MakeContributions' 'OptOut', 'OnAContributionsHoliday', 'OnASavingsSuspension', 'NotCurrentlyAKiwiSaverMember' for employees without a KiwiSaver membership",
            ),
            v.metadata({ examples: ['MakeContributions'] }),
          ),
        ),
        kiwiSaverStatus: v.optional(
          v.pipe(
            v.picklist([
              'ActiveKiwiSaverMember',
              'AutomaticallyEnrolledIntoKiwiSaver',
              'EmployedForLessThan28Days',
              'NotRequiredToBeAutomaticallyEnrolled',
              'OptedIntoKiwiSaver',
              'NotEligibleForKiwiSaver',
            ]),
            v.description(
              'KiwiSaver eligibility. Required in POST requests for all tax codes except WT and NSW.',
            ),
            v.metadata({ examples: ['ActiveKiwiSaverMember'] }),
          ),
        ),
        kiwiSaverEmployeeContributionRatePercentage: v.optional(
          v.pipe(
            v.number(),
            v.description('Employee Contribution percentage.'),
            v.metadata({ examples: [4] }),
          ),
        ),
        kiwiSaverEmployerContributionRatePercentage: v.optional(
          v.pipe(
            v.number(),
            v.description('Employer Contribution percentage.'),
            v.metadata({ examples: [10] }),
          ),
        ),
        kiwiSaverEmployerSalarySacrificeContributionRatePercentage: v.optional(
          v.pipe(
            v.number(),
            v.description('Employer Contribution through Salary Sacrifice percentage.'),
            v.metadata({ examples: [2] }),
          ),
        ),
        kiwiSaverOptOutDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('Opt Out Date.'),
            v.metadata({ examples: ['2020-06-01T00:00:00'] }),
          ),
        ),
        kiwiSaverContributionHolidayEndDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('Contribution holiday expiry date or end date.'),
            v.metadata({ examples: ['2019-06-01T00:00:00'] }),
          ),
        ),
        hasStudentLoanBalance: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Does the employee have a remaining student loan balance? Set a remaining balance if you have received a letter from IR.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        studentLoanBalance: v.optional(
          v.pipe(
            v.number(),
            v.description("The employee's student loan balance shown on the letter from IR."),
            v.metadata({ examples: [30] }),
          ),
        ),
        studentLoanAsAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('The date of the letter from IR.'),
            v.metadata({ examples: ['2020-07-01T00:00:00'] }),
          ),
        ),
        registeredForGST: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Is the employee registered for GST? Required in POST requests when taxCode is WT.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(EmployeeTaxObjectSchema),
  getEmployeesEmployeeIDOpeningBalances: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/OpeningBalances',
      tags: ['PayrollNz'],
      summary: 'Retrieves the opening balance for a specific employee',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    )
    .output(EmployeeOpeningBalancesObjectSchema),
  postEmployeesEmployeeIDOpeningBalances: oc
    .route({
      method: 'POST',
      path: '/Employees/{EmployeeID}/OpeningBalances',
      tags: ['PayrollNz'],
      summary: 'Creates opening balances for a specific employee',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    )
    .output(EmployeeOpeningBalancesObjectSchema),
  getEmployeesEmployeeIDLeave: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/Leave',
      tags: ['PayrollNz'],
      summary: 'Retrieves leave records for a specific employee',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    )
    .output(EmployeeLeavesSchema),
  postEmployeesEmployeeIDLeave: oc
    .route({
      method: 'POST',
      path: '/Employees/{EmployeeID}/Leave',
      tags: ['PayrollNz'],
      summary: 'Creates leave records for a specific employee',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        leaveID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The Xero identifier for LeaveType'),
          ),
        ),
        leaveTypeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The Xero identifier for LeaveType'),
        ),
        description: v.pipe(
          v.string(),
          v.description('The description of the leave  (max length = 50)'),
        ),
        startDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Start date of the leave (YYYY-MM-DD)'),
        ),
        endDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('End date of the leave (YYYY-MM-DD)'),
        ),
        periods: v.optional(
          v.pipe(
            v.array(LeavePeriodSchema),
            v.description(
              'The leave period information. The StartDate, EndDate and NumberOfUnits needs to be specified when you do not want to calculate NumberOfUnits automatically. Using incorrect period StartDate and EndDate will result in automatic computation of the NumberOfUnits.',
            ),
          ),
        ),
        updatedDateUTC: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('UTC timestamp of last update to the leave type note'),
          ),
        ),
      }),
    )
    .output(EmployeeLeaveObjectSchema),
  putEmployeesEmployeeIDLeaveLeaveID: oc
    .route({
      method: 'PUT',
      path: '/Employees/{EmployeeID}/Leave/{LeaveID}',
      tags: ['PayrollNz'],
      summary: 'Updates leave records for a specific employee',
      successDescription: 'successful response',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        LeaveID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['c4be24e5-e840-4c92-9eaa-2d86cd596314'] }),
        ),
        leaveID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The Xero identifier for LeaveType'),
          ),
        ),
        leaveTypeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The Xero identifier for LeaveType'),
        ),
        description: v.pipe(
          v.string(),
          v.description('The description of the leave  (max length = 50)'),
        ),
        startDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Start date of the leave (YYYY-MM-DD)'),
        ),
        endDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('End date of the leave (YYYY-MM-DD)'),
        ),
        periods: v.optional(
          v.pipe(
            v.array(LeavePeriodSchema),
            v.description(
              'The leave period information. The StartDate, EndDate and NumberOfUnits needs to be specified when you do not want to calculate NumberOfUnits automatically. Using incorrect period StartDate and EndDate will result in automatic computation of the NumberOfUnits.',
            ),
          ),
        ),
        updatedDateUTC: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('UTC timestamp of last update to the leave type note'),
          ),
        ),
      }),
    )
    .output(EmployeeLeaveObjectSchema),
  deleteEmployeesEmployeeIDLeaveLeaveID: oc
    .route({
      method: 'DELETE',
      path: '/Employees/{EmployeeID}/Leave/{LeaveID}',
      tags: ['PayrollNz'],
      summary: 'Deletes a leave record for a specific employee',
      successDescription: 'successful response',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        LeaveID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['c4be24e5-e840-4c92-9eaa-2d86cd596314'] }),
        ),
      }),
    )
    .output(EmployeeLeaveObjectSchema),
  getEmployeesEmployeeIDLeaveBalances: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/LeaveBalances',
      tags: ['PayrollNz'],
      summary: 'Retrieves leave balances for a specific employee',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    )
    .output(EmployeeLeaveBalancesSchema),
  getEmployeesEmployeeIDLeavePeriods: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/LeavePeriods',
      tags: ['PayrollNz'],
      summary: 'Retrieves leave periods for a specific employee',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    )
    .output(LeavePeriodsSchema),
  postEmployeesEmployeeIDLeaveSetup: oc
    .route({
      method: 'POST',
      path: '/Employees/{EmployeeID}/LeaveSetup',
      tags: ['PayrollNz'],
      summary:
        'Creates a leave set-up for a specific employee. This is required before viewing, configuring and requesting leave for an employee',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        includeHolidayPay: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Identifier if holiday pay will be included in each payslip'),
            v.metadata({ examples: [false] }),
          ),
        ),
        holidayPayOpeningBalance: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Initial holiday pay balance. A percentage — usually 8% — of gross earnings since their last work anniversary.',
            ),
            v.metadata({ examples: [10.5] }),
          ),
        ),
        annualLeaveOpeningBalance: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Initial annual leave balance. The balance at their last anniversary, less any leave taken since then and excluding accrued annual leave.',
            ),
            v.metadata({ examples: [25.89] }),
          ),
        ),
        negativeAnnualLeaveBalancePaidAmount: v.optional(
          v.pipe(
            v.number(),
            v.description('The dollar value of annual leave opening balance if negative.'),
            v.metadata({ examples: [10] }),
          ),
        ),
        SickLeaveToAccrueAnnually: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Number of units accrued annually for sick leave. The type of units is determined by the property "TypeOfUnitsToAccrue" on the "Sick Leave" leave type',
            ),
            v.metadata({ examples: [100.5] }),
          ),
        ),
        SickLeaveMaximumToAccrue: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Maximum number of units accrued annually for sick leave. The type of units is determined by the property "TypeOfUnitsToAccrue" on the "Sick Leave" leave type',
            ),
            v.metadata({ examples: [200.5] }),
          ),
        ),
        sickLeaveOpeningBalance: v.optional(
          v.pipe(
            v.number(),
            v.description(
              "Initial sick leave balance. This will be positive unless they've taken sick leave in advance",
            ),
            v.metadata({ examples: [10.5] }),
          ),
        ),
        SickLeaveScheduleOfAccrual: v.optional(
          v.pipe(
            v.string(),
            v.description('Set Schedule of Accrual Type for Sick Leave'),
            v.metadata({ examples: ['OnAnniversaryDate'] }),
          ),
        ),
        SickLeaveAnniversaryDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'If Sick Leave Schedule of Accrual is "OnAnniversaryDate", this is the date when entitled to Sick Leave. When null the Employee\'s start date is used as the anniversary date',
            ),
            v.metadata({ examples: ['2020-01-19'] }),
          ),
        ),
        AnnualLeaveAnniversaryDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              "The first date the employee will accrue Annual Leave. When null the Employee's start date is used as the anniversary date",
            ),
            v.metadata({ examples: ['2020-01-19'] }),
          ),
        ),
      }),
    )
    .output(EmployeeLeaveSetupObjectSchema),
  getEmployeesEmployeeIDLeaveTypes: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/LeaveTypes',
      tags: ['PayrollNz'],
      summary: 'Retrieves leave types for a specific employee',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    )
    .output(EmployeeLeaveTypesSchema),
  postEmployeesEmployeeIDLeaveTypes: oc
    .route({
      method: 'POST',
      path: '/Employees/{EmployeeID}/LeaveTypes',
      tags: ['PayrollNz'],
      summary: 'Creates leave type records for a specific employee',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        leaveTypeID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The Xero identifier for leave type'),
          ),
        ),
        scheduleOfAccrual: v.optional(
          v.pipe(
            v.picklist([
              'AnnuallyAfter6Months',
              'OnAnniversaryDate',
              'PercentageOfGrossEarnings',
              'NoAccruals',
            ]),
            v.description('The schedule of accrual'),
          ),
        ),
        unitsAccruedAnnually: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The number of units accrued for the leave annually. This is 0 when the ScheduleOfAccrual chosen is "NoAccruals"',
            ),
          ),
        ),
        typeOfUnitsToAccrue: v.optional(
          v.pipe(v.string(), v.description('The type of units accrued for the leave annually')),
        ),
        maximumToAccrue: v.optional(
          v.pipe(
            v.number(),
            v.description('The maximum number of units that can be accrued for the leave'),
          ),
        ),
        openingBalance: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The initial number of units assigned when the leave was added to the employee',
            ),
          ),
        ),
        openingBalanceTypeOfUnits: v.optional(
          v.pipe(v.string(), v.description('The type of units for the opening balance')),
        ),
        rateAccruedHourly: v.optional(
          v.pipe(v.number(), v.description('not supported in Payroll NZ')),
        ),
        percentageOfGrossEarnings: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Specific for scheduleOfAccrual having percentage of gross earnings. Identifies how much percentage of gross earnings is accrued per pay period.',
            ),
          ),
        ),
        includeHolidayPayEveryPay: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Specific to Holiday pay. Flag determining if pay for leave type is added on each pay run.',
            ),
          ),
        ),
        showAnnualLeaveInAdvance: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Specific to Annual Leave. Flag to include leave available to take in advance in the balance in the payslip',
            ),
          ),
        ),
        annualLeaveTotalAmountPaid: v.optional(
          v.pipe(
            v.number(),
            v.description('Specific to Annual Leave. Annual leave balance in dollars'),
          ),
        ),
        scheduleOfAccrualDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('The date when an employee becomes entitled to their accrual.'),
            v.metadata({ examples: ['2020-01-19'] }),
          ),
        ),
      }),
    )
    .output(EmployeeLeaveTypeObjectSchema),
  getEmployeesEmployeeIDPaymentMethods: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/PaymentMethods',
      tags: ['PayrollNz'],
      summary: 'Retrieves available payment methods for a specific employee',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    )
    .output(PaymentMethodObjectSchema),
  postEmployeesEmployeeIDPaymentMethods: oc
    .route({
      method: 'POST',
      path: '/Employees/{EmployeeID}/PaymentMethods',
      tags: ['PayrollNz'],
      summary: 'Creates a payment method for an employee',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        paymentMethod: v.optional(
          v.pipe(
            v.picklist(['Cheque', 'Electronically', 'Manual']),
            v.description('The payment method code'),
          ),
        ),
        bankAccounts: v.optional(v.array(BankAccountSchema)),
      }),
    )
    .output(PaymentMethodObjectSchema),
  getEmployeesEmployeeIDPayTemplates: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/PayTemplates',
      tags: ['PayrollNz'],
      summary: 'Retrieves pay templates for a specific employee',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    )
    .output(EmployeePayTemplatesSchema),
  postEmployeesEmployeeIDPayTemplatesEarnings: oc
    .route({
      method: 'POST',
      path: '/Employees/{EmployeeID}/PayTemplates/Earnings',
      tags: ['PayrollNz'],
      summary: 'Creates earnings template records for an employee',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        payTemplateEarningID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The Xero identifier for the earnings template'),
          ),
        ),
        ratePerUnit: v.optional(v.pipe(v.number(), v.description('The rate per unit'))),
        numberOfUnits: v.optional(v.pipe(v.number(), v.description('The rate per unit'))),
        fixedAmount: v.optional(v.pipe(v.number(), v.description('The fixed amount per period'))),
        earningsRateID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The corresponding earnings rate identifier'),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('The read-only name of the Earning Template.')),
        ),
      }),
    )
    .output(EarningsTemplateObjectSchema),
  putEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningID: oc
    .route({
      method: 'PUT',
      path: '/Employees/{EmployeeID}/PayTemplates/Earnings/{PayTemplateEarningID}',
      tags: ['PayrollNz'],
      summary: 'Updates an earnings template records for an employee',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        PayTemplateEarningID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
        ),
        payTemplateEarningID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The Xero identifier for the earnings template'),
          ),
        ),
        ratePerUnit: v.optional(v.pipe(v.number(), v.description('The rate per unit'))),
        numberOfUnits: v.optional(v.pipe(v.number(), v.description('The rate per unit'))),
        fixedAmount: v.optional(v.pipe(v.number(), v.description('The fixed amount per period'))),
        earningsRateID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The corresponding earnings rate identifier'),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('The read-only name of the Earning Template.')),
        ),
      }),
    )
    .output(EarningsTemplateObjectSchema),
  deleteEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningID: oc
    .route({
      method: 'DELETE',
      path: '/Employees/{EmployeeID}/PayTemplates/Earnings/{PayTemplateEarningID}',
      tags: ['PayrollNz'],
      summary: "Deletes an employee's earnings template record",
      successDescription: 'deletion successful',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        PayTemplateEarningID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
        ),
      }),
    )
    .output(EarningsTemplateObjectSchema),
  postEmployeesEmployeeIDPayTemplateEarnings: oc
    .route({
      method: 'POST',
      path: '/Employees/{EmployeeID}/PayTemplateEarnings',
      tags: ['PayrollNz'],
      summary: 'Creates multiple employee earnings template records for a specific employee',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    )
    .output(EmployeeEarningsTemplatesSchema),
  getDeductions: oc
    .route({
      method: 'GET',
      path: '/Deductions',
      tags: ['PayrollNz'],
      summary: 'Retrieves deductions for a specific employee',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(DeductionsSchema),
  postDeductions: oc
    .route({
      method: 'POST',
      path: '/Deductions',
      tags: ['PayrollNz'],
      summary: 'Creates a new deduction for a specific employee',
      successDescription: 'search results matching criteria',
    })
    .input(DeductionSchema)
    .output(DeductionObjectSchema),
  getDeductionsDeductionId: oc
    .route({
      method: 'GET',
      path: '/Deductions/{deductionId}',
      tags: ['PayrollNz'],
      summary: 'Retrieves a single deduction by using a unique deduction ID',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        deductionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DeductionObjectSchema),
  getStatutoryDeductions: oc
    .route({
      method: 'GET',
      path: '/StatutoryDeductions',
      tags: ['PayrollNz'],
      summary: 'Retrieves statutory deductions',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(StatutoryDeductionsSchema),
  getStatutoryDeductionsId: oc
    .route({
      method: 'GET',
      path: '/StatutoryDeductions/{id}',
      tags: ['PayrollNz'],
      summary: 'Retrieves a specific statutory deduction by using a unique statutory deductions id',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(StatutoryDeductionObjectSchema),
  getSuperannuations: oc
    .route({
      method: 'GET',
      path: '/Superannuations',
      tags: ['PayrollNz'],
      summary: 'Retrieves superannuations',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(SuperannuationsSchema),
  postSuperannuations: oc
    .route({
      method: 'POST',
      path: '/Superannuations',
      tags: ['PayrollNz'],
      summary: 'Creates a new superannuation',
      successDescription: 'search results matching criteria',
    })
    .input(BenefitSchema)
    .output(SuperannuationObjectSchema),
  getSuperannuationsSuperannuationID: oc
    .route({
      method: 'GET',
      path: '/Superannuations/{SuperannuationID}',
      tags: ['PayrollNz'],
      summary: 'Retrieves a specific superannuation using a unique superannuation ID',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        SuperannuationID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(SuperannuationObjectSchema),
  getEarningsRates: oc
    .route({
      method: 'GET',
      path: '/EarningsRates',
      tags: ['PayrollNz'],
      summary: 'Retrieves earnings rates',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(EarningsRatesSchema),
  postEarningsRates: oc
    .route({
      method: 'POST',
      path: '/EarningsRates',
      tags: ['PayrollNz'],
      summary: 'Creates a new earnings rate',
      successDescription: 'search results matching criteria',
    })
    .input(EarningsRateSchema)
    .output(EarningsRateObjectSchema),
  getEarningsRatesEarningsRateID: oc
    .route({
      method: 'GET',
      path: '/EarningsRates/{EarningsRateID}',
      tags: ['PayrollNz'],
      summary: 'Retrieves a specific earnings rates by using a unique earnings rate id',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        EarningsRateID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(EarningsRateObjectSchema),
  getLeaveTypes: oc
    .route({
      method: 'GET',
      path: '/LeaveTypes',
      tags: ['PayrollNz'],
      summary: 'Retrieves leave types',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        ActiveOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(LeaveTypesSchema),
  postLeaveTypes: oc
    .route({
      method: 'POST',
      path: '/LeaveTypes',
      tags: ['PayrollNz'],
      summary: 'Creates a new leave type',
      successDescription: 'search results matching criteria',
    })
    .input(LeaveTypeSchema)
    .output(LeaveTypeObjectSchema),
  getLeaveTypesLeaveTypeID: oc
    .route({
      method: 'GET',
      path: '/LeaveTypes/{LeaveTypeID}',
      tags: ['PayrollNz'],
      summary: 'Retrieves a specific leave type by using a unique leave type ID',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        LeaveTypeID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(LeaveTypeObjectSchema),
  getReimbursements: oc
    .route({
      method: 'GET',
      path: '/Reimbursements',
      tags: ['PayrollNz'],
      summary: 'Retrieves reimbursements',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(ReimbursementsSchema),
  postReimbursements: oc
    .route({
      method: 'POST',
      path: '/Reimbursements',
      tags: ['PayrollNz'],
      summary: 'Creates a new reimbursement',
      successDescription: 'search results matching criteria',
    })
    .input(ReimbursementSchema)
    .output(ReimbursementObjectSchema),
  getReimbursementsReimbursementID: oc
    .route({
      method: 'GET',
      path: '/Reimbursements/{ReimbursementID}',
      tags: ['PayrollNz'],
      summary: 'Retrieves a specific reimbursement by using a unique reimbursement ID',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        ReimbursementID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ReimbursementObjectSchema),
  getTimesheets: oc
    .route({
      method: 'GET',
      path: '/Timesheets',
      tags: ['PayrollNz'],
      summary: 'Retrieves timesheets',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        filter: v.optional(v.string()),
        status: v.optional(v.string()),
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(TimesheetsSchema),
  postTimesheets: oc
    .route({
      method: 'POST',
      path: '/Timesheets',
      tags: ['PayrollNz'],
      summary: 'Creates a new timesheet',
      successDescription: 'search results matching criteria',
    })
    .input(TimesheetSchema)
    .output(TimesheetObjectSchema),
  getTimesheetsTimesheetID: oc
    .route({
      method: 'GET',
      path: '/Timesheets/{TimesheetID}',
      tags: ['PayrollNz'],
      summary: 'Retrieves a specific timesheet by using a unique timesheet ID',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        TimesheetID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(TimesheetObjectSchema),
  deleteTimesheetsTimesheetID: oc
    .route({
      method: 'DELETE',
      path: '/Timesheets/{TimesheetID}',
      tags: ['PayrollNz'],
      summary: 'Deletes a timesheet',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        TimesheetID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(TimesheetLineSchema),
  postTimesheetsTimesheetIDLines: oc
    .route({
      method: 'POST',
      path: '/Timesheets/{TimesheetID}/Lines',
      tags: ['PayrollNz'],
      summary: 'Create a new timesheet line for a specific time sheet',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        TimesheetID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        timesheetLineID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The Xero identifier for a Timesheet Line'),
          ),
        ),
        date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The Date that this Timesheet Line is for (YYYY-MM-DD)'),
        ),
        earningsRateID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The Xero identifier for the Earnings Rate that the Timesheet is for'),
        ),
        trackingItemID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The Xero identifier for the Tracking Item that the Timesheet is for'),
          ),
        ),
        numberOfUnits: v.pipe(
          v.number(),
          v.description('The Number of Units of the Timesheet Line'),
        ),
      }),
    )
    .output(TimesheetLineObjectSchema),
  postTimesheetsTimesheetIDApprove: oc
    .route({
      method: 'POST',
      path: '/Timesheets/{TimesheetID}/Approve',
      tags: ['PayrollNz'],
      summary: 'Approves a timesheet',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        TimesheetID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(TimesheetObjectSchema),
  postTimesheetsTimesheetIDRevertToDraft: oc
    .route({
      method: 'POST',
      path: '/Timesheets/{TimesheetID}/RevertToDraft',
      tags: ['PayrollNz'],
      summary: 'Reverts a timesheet to draft',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        TimesheetID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(TimesheetObjectSchema),
  putTimesheetsTimesheetIDLinesTimesheetLineID: oc
    .route({
      method: 'PUT',
      path: '/Timesheets/{TimesheetID}/Lines/{TimesheetLineID}',
      tags: ['PayrollNz'],
      summary: 'Updates a timesheet line for a specific timesheet',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        TimesheetID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        TimesheetLineID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        timesheetLineID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The Xero identifier for a Timesheet Line'),
          ),
        ),
        date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The Date that this Timesheet Line is for (YYYY-MM-DD)'),
        ),
        earningsRateID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The Xero identifier for the Earnings Rate that the Timesheet is for'),
        ),
        trackingItemID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The Xero identifier for the Tracking Item that the Timesheet is for'),
          ),
        ),
        numberOfUnits: v.pipe(
          v.number(),
          v.description('The Number of Units of the Timesheet Line'),
        ),
      }),
    )
    .output(TimesheetLineObjectSchema),
  deleteTimesheetsTimesheetIDLinesTimesheetLineID: oc
    .route({
      method: 'DELETE',
      path: '/Timesheets/{TimesheetID}/Lines/{TimesheetLineID}',
      tags: ['PayrollNz'],
      summary: 'Deletes a timesheet line for a specific timesheet',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        TimesheetID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        TimesheetLineID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(TimesheetLineSchema),
  getPayRunCalendars: oc
    .route({
      method: 'GET',
      path: '/PayRunCalendars',
      tags: ['PayrollNz'],
      summary: 'Retrieves payrun calendars',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(PayRunCalendarsSchema),
  postPayRunCalendars: oc
    .route({
      method: 'POST',
      path: '/PayRunCalendars',
      tags: ['PayrollNz'],
      summary: 'Creates a new payrun calendar',
      successDescription: 'search results matching criteria',
    })
    .input(PayRunCalendarSchema)
    .output(PayRunCalendarObjectSchema),
  getPayRunCalendarsPayrollCalendarID: oc
    .route({
      method: 'GET',
      path: '/PayRunCalendars/{PayrollCalendarID}',
      tags: ['PayrollNz'],
      summary: 'Retrieves a specific payrun calendar by using a unique payroll calendar ID',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        PayrollCalendarID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(PayRunCalendarObjectSchema),
  getEmployeesEmployeeIDSalaryAndWages: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/SalaryAndWages',
      tags: ['PayrollNz'],
      summary: "Retrieves an employee's salary and wages",
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(SalaryAndWagesSchema),
  postEmployeesEmployeeIDSalaryAndWages: oc
    .route({
      method: 'POST',
      path: '/Employees/{EmployeeID}/SalaryAndWages',
      tags: ['PayrollNz'],
      summary: 'Creates an employee salary and wage record',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        salaryAndWagesID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Xero unique identifier for a salary and wages record'),
          ),
        ),
        earningsRateID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Xero unique identifier for an earnings rate'),
        ),
        numberOfUnitsPerWeek: v.pipe(
          v.number(),
          v.description('The Number of Units per week for the corresponding salary and wages'),
        ),
        ratePerUnit: v.optional(
          v.pipe(
            v.number(),
            v.description('The rate of each unit for the corresponding salary and wages'),
          ),
        ),
        numberOfUnitsPerDay: v.pipe(
          v.number(),
          v.description('The Number of Units per day for the corresponding salary and wages'),
        ),
        daysPerWeek: v.optional(
          v.pipe(v.number(), v.description('The days per week for the salary.')),
        ),
        effectiveFrom: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The effective date of the corresponding salary and wages'),
        ),
        annualSalary: v.pipe(v.number(), v.description('The annual salary')),
        status: v.pipe(
          v.picklist(['Active', 'Pending', 'History']),
          v.description('The current status of the corresponding salary and wages'),
        ),
        paymentType: v.pipe(
          v.picklist(['Salary', 'Hourly']),
          v.description('The type of the payment of the corresponding salary and wages'),
        ),
        workPatternType: v.optional(
          v.pipe(
            v.picklist(['DaysAndHours', 'RegularWeek']),
            v.description('The type of the Working Pattern of the corresponding salary and wages'),
          ),
        ),
      }),
    )
    .output(SalaryAndWageObjectSchema),
  getEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesID: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/SalaryAndWages/{SalaryAndWagesID}',
      tags: ['PayrollNz'],
      summary:
        "Retrieves an employee's salary and wages record by using a unique salary and wage ID",
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        SalaryAndWagesID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
        ),
      }),
    )
    .output(SalaryAndWagesSchema),
  putEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesID: oc
    .route({
      method: 'PUT',
      path: '/Employees/{EmployeeID}/SalaryAndWages/{SalaryAndWagesID}',
      tags: ['PayrollNz'],
      summary: "Updates an employee's salary and wages record",
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        SalaryAndWagesID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
        ),
        salaryAndWagesID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Xero unique identifier for a salary and wages record'),
          ),
        ),
        earningsRateID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Xero unique identifier for an earnings rate'),
        ),
        numberOfUnitsPerWeek: v.pipe(
          v.number(),
          v.description('The Number of Units per week for the corresponding salary and wages'),
        ),
        ratePerUnit: v.optional(
          v.pipe(
            v.number(),
            v.description('The rate of each unit for the corresponding salary and wages'),
          ),
        ),
        numberOfUnitsPerDay: v.pipe(
          v.number(),
          v.description('The Number of Units per day for the corresponding salary and wages'),
        ),
        daysPerWeek: v.optional(
          v.pipe(v.number(), v.description('The days per week for the salary.')),
        ),
        effectiveFrom: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The effective date of the corresponding salary and wages'),
        ),
        annualSalary: v.pipe(v.number(), v.description('The annual salary')),
        status: v.pipe(
          v.picklist(['Active', 'Pending', 'History']),
          v.description('The current status of the corresponding salary and wages'),
        ),
        paymentType: v.pipe(
          v.picklist(['Salary', 'Hourly']),
          v.description('The type of the payment of the corresponding salary and wages'),
        ),
        workPatternType: v.optional(
          v.pipe(
            v.picklist(['DaysAndHours', 'RegularWeek']),
            v.description('The type of the Working Pattern of the corresponding salary and wages'),
          ),
        ),
      }),
    )
    .output(SalaryAndWageObjectSchema),
  deleteEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesID: oc
    .route({
      method: 'DELETE',
      path: '/Employees/{EmployeeID}/SalaryAndWages/{SalaryAndWagesID}',
      tags: ['PayrollNz'],
      summary: "Deletes an employee's salary and wages record",
      successDescription: 'deletion successful',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        SalaryAndWagesID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
        ),
      }),
    )
    .output(SalaryAndWageObjectSchema),
  getPayRuns: oc
    .route({
      method: 'GET',
      path: '/PayRuns',
      tags: ['PayrollNz'],
      summary: 'Retrieves pay runs',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        status: v.optional(v.picklist(['Draft', 'Posted'])),
      }),
    )
    .output(PayRunsSchema),
  postPayRuns: oc
    .route({
      method: 'POST',
      path: '/PayRuns',
      tags: ['PayrollNz'],
      summary: 'Creates a pay run',
      successDescription: 'created payrun results',
    })
    .input(PayRunSchema)
    .output(PayRunObjectSchema),
  getPayRunsPayRunID: oc
    .route({
      method: 'GET',
      path: '/PayRuns/{PayRunID}',
      tags: ['PayrollNz'],
      summary: 'Retrieves a specific pay run by using a unique pay run ID',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        PayRunID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(PayRunObjectSchema),
  getPaySlips: oc
    .route({
      method: 'GET',
      path: '/PaySlips',
      tags: ['PayrollNz'],
      summary: 'Retrieves payslips',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        PayRunID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(PaySlipsSchema),
  getPaySlipsPaySlipID: oc
    .route({
      method: 'GET',
      path: '/PaySlips/{PaySlipID}',
      tags: ['PayrollNz'],
      summary: 'Retrieves a specific payslip by a unique pay slip ID',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        PaySlipID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(PaySlipObjectSchema),
  putPaySlipsPaySlipID: oc
    .route({
      method: 'PUT',
      path: '/PaySlips/{PaySlipID}',
      tags: ['PayrollNz'],
      summary: 'Creates an employee pay slip',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        PaySlipID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        paySlipID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The Xero identifier for a PaySlip'),
          ),
        ),
        employeeID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The Xero identifier for payroll employee'),
          ),
        ),
        payRunID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The Xero identifier for the associated payrun'),
          ),
        ),
        lastEdited: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('The date payslip was last updated'),
          ),
        ),
        firstName: v.optional(v.pipe(v.string(), v.description('Employee first name'))),
        lastName: v.optional(v.pipe(v.string(), v.description('Employee last name'))),
        totalEarnings: v.optional(
          v.pipe(
            v.number(),
            v.description('Total earnings before any deductions. Same as gross earnings for NZ.'),
          ),
        ),
        grossEarnings: v.optional(
          v.pipe(
            v.number(),
            v.description('Total earnings before any deductions. Same as total earnings for NZ.'),
          ),
        ),
        totalPay: v.optional(v.pipe(v.number(), v.description('The employee net pay'))),
        totalEmployerTaxes: v.optional(
          v.pipe(v.number(), v.description("The employer's tax obligation")),
        ),
        totalEmployeeTaxes: v.optional(
          v.pipe(
            v.number(),
            v.description("The part of an employee's earnings that is deducted for tax purposes"),
          ),
        ),
        totalDeductions: v.optional(
          v.pipe(
            v.number(),
            v.description("Total amount subtracted from an employee's earnings to reach total pay"),
          ),
        ),
        totalReimbursements: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Total reimbursements are nontaxable payments to an employee used to repay out-of-pocket expenses when the person incurs those expenses through employment',
            ),
          ),
        ),
        totalStatutoryDeductions: v.optional(
          v.pipe(
            v.number(),
            v.description("Total amounts required by law to subtract from the employee's earnings"),
          ),
        ),
        totalSuperannuation: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Benefits (also called fringe benefits, perquisites or perks) are various non-earnings compensations provided to employees in addition to their normal earnings or salaries',
            ),
          ),
        ),
        bacsHash: v.optional(v.pipe(v.string(), v.description('BACS Service User Number'))),
        paymentMethod: v.optional(
          v.pipe(
            v.picklist(['Cheque', 'Electronically', 'Manual']),
            v.description('The payment method code'),
          ),
        ),
        earningsLines: v.optional(EarningsLinesSchema),
        leaveEarningsLines: v.optional(LeaveEarningsLinesSchema),
        timesheetEarningsLines: v.optional(TimesheetEarningsLinesSchema),
        deductionLines: v.optional(DeductionLinesSchema),
        reimbursementLines: v.optional(ReimbursementLinesSchema),
        leaveAccrualLines: v.optional(LeaveAccrualLinesSchema),
        superannuationLines: v.optional(SuperannuationLinesSchema),
        paymentLines: v.optional(PaymentLinesSchema),
        employeeTaxLines: v.optional(TaxLinesSchema),
        employerTaxLines: v.optional(TaxLinesSchema),
        statutoryDeductionLines: v.optional(StatutoryDeductionLinesSchema),
        taxSettings: v.optional(TaxSettingsSchema),
        grossEarningsHistory: v.optional(GrossEarningsHistorySchema),
      }),
    )
    .output(PaySlipObjectSchema),
  getSettings: oc
    .route({
      method: 'GET',
      path: '/Settings',
      tags: ['PayrollNz'],
      summary: 'Retrieves settings',
      successDescription: 'search results matching criteria',
    })
    .output(SettingsSchema),
  getSettingsTrackingCategories: oc
    .route({
      method: 'GET',
      path: '/Settings/TrackingCategories',
      tags: ['PayrollNz'],
      summary: 'Retrieves tracking categories',
      successDescription: 'search results matching criteria',
    })
    .output(TrackingCategoriesSchema),
  getEmployeesEmployeeIDWorkingPatterns: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/Working-Patterns',
      tags: ['PayrollNz'],
      summary: "Retrieves employee's working patterns",
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    )
    .output(EmployeeWorkingPatternsObjectSchema),
  postEmployeesEmployeeIDWorkingPatterns: oc
    .route({
      method: 'POST',
      path: '/Employees/{EmployeeID}/Working-Patterns',
      tags: ['PayrollNz'],
      summary: 'Creates an employee working pattern',
      successDescription: 'employee working pattern correctly added',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        effectiveFrom: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The effective date of the corresponding salary and wages'),
        ),
        workingWeeks: WorkingWeeksSchema,
      }),
    )
    .output(EmployeeWorkingPatternWithWorkingWeeksObjectSchema),
  getEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternID: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/Working-Patterns/{EmployeeWorkingPatternID}',
      tags: ['PayrollNz'],
      summary: "Retrieves employee's working patterns",
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        EmployeeWorkingPatternID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09f3b118db9c'] }),
        ),
      }),
    )
    .output(EmployeeWorkingPatternWithWorkingWeeksObjectSchema),
  deleteEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternID: oc
    .route({
      method: 'DELETE',
      path: '/Employees/{EmployeeID}/Working-Patterns/{EmployeeWorkingPatternID}',
      tags: ['PayrollNz'],
      summary: "deletes employee's working patterns",
      successDescription: 'successful response',
    })
    .input(
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        EmployeeWorkingPatternID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09f3b118db9c'] }),
        ),
      }),
    )
    .output(EmployeeLeaveObjectSchema),
}
