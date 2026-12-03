import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AddressSchema,
  BankAccountSchema,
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
  LeavePeriodSchema,
  LeavePeriodsSchema,
  PaymentMethodObjectSchema,
  SalaryAndWageObjectSchema,
  SalaryAndWagesSchema,
  TaxCodeSchema,
  WorkingWeeksSchema,
} from '../components'

export const getEmployees = os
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
  .output(EmployeesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmployees = os
  .route({
    method: 'POST',
    path: '/Employees',
    tags: ['PayrollNz'],
    summary: 'Creates an employees',
    successDescription: 'search results matching criteria',
  })
  .input(EmployeeSchema)
  .output(EmployeeObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployeesEmployeeID = os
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
  .output(EmployeeObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEmployeesEmployeeID = os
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
  .output(EmployeeObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmployeesEmployeeIDEmployment = os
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
  .output(EmploymentObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployeesEmployeeIDTax = os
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
  .output(EmployeeTaxObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmployeesEmployeeIDTax = os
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
        v.pipe(v.string(), v.description('The IRD Number.'), v.metadata({ examples: [111111111] })),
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
  .output(EmployeeTaxObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployeesEmployeeIDOpeningBalances = os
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
  .output(EmployeeOpeningBalancesObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmployeesEmployeeIDOpeningBalances = os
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
  .output(EmployeeOpeningBalancesObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployeesEmployeeIDLeave = os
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
  .output(EmployeeLeavesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmployeesEmployeeIDLeave = os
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
  .output(EmployeeLeaveObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEmployeesEmployeeIDLeaveLeaveID = os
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
  .output(EmployeeLeaveObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEmployeesEmployeeIDLeaveLeaveID = os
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
  .output(EmployeeLeaveObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployeesEmployeeIDLeaveBalances = os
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
  .output(EmployeeLeaveBalancesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployeesEmployeeIDLeavePeriods = os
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
  .output(LeavePeriodsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmployeesEmployeeIDLeaveSetup = os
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
  .output(EmployeeLeaveSetupObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployeesEmployeeIDLeaveTypes = os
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
  .output(EmployeeLeaveTypesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmployeesEmployeeIDLeaveTypes = os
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
  .output(EmployeeLeaveTypeObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployeesEmployeeIDPaymentMethods = os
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
  .output(PaymentMethodObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmployeesEmployeeIDPaymentMethods = os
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
  .output(PaymentMethodObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployeesEmployeeIDPayTemplates = os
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
  .output(EmployeePayTemplatesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmployeesEmployeeIDPayTemplatesEarnings = os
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
  .output(EarningsTemplateObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningID = os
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
  .output(EarningsTemplateObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningID = os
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
  .output(EarningsTemplateObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmployeesEmployeeIDPayTemplateEarnings = os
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
  .output(EmployeeEarningsTemplatesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployeesEmployeeIDSalaryAndWages = os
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
  .output(SalaryAndWagesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmployeesEmployeeIDSalaryAndWages = os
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
  .output(SalaryAndWageObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesID = os
  .route({
    method: 'GET',
    path: '/Employees/{EmployeeID}/SalaryAndWages/{SalaryAndWagesID}',
    tags: ['PayrollNz'],
    summary: "Retrieves an employee's salary and wages record by using a unique salary and wage ID",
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
  .output(SalaryAndWagesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesID = os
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
  .output(SalaryAndWageObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesID = os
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
  .output(SalaryAndWageObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployeesEmployeeIDWorkingPatterns = os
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
  .output(EmployeeWorkingPatternsObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmployeesEmployeeIDWorkingPatterns = os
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
  .output(EmployeeWorkingPatternWithWorkingWeeksObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternID = os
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
  .output(EmployeeWorkingPatternWithWorkingWeeksObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternID = os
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
  .output(EmployeeLeaveObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
