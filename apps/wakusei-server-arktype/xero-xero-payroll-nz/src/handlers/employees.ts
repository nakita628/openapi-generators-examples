import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'filter?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ EmployeeID: type('string.uuid') }))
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
    type({
      EmployeeID: type('string.uuid'),
      'employeeID?': type('string.uuid').describe('Xero unique identifier for the employee'),
      'title?': type('string').describe('Title of the employee'),
      firstName: type('string').describe('First name of employee'),
      lastName: type('string').describe('Last name of employee'),
      dateOfBirth: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Date of birth of the employee (YYYY-MM-DD)'),
      address: AddressSchema,
      'email?': type('string').describe('The email address for the employee'),
      'gender?': type("'M' | 'F'").describe('The employee’s gender'),
      'phoneNumber?': type('string').describe('Employee phone number'),
      'startDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Employment start date of the employee at the time it was requested'),
      'endDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Employment end date of the employee at the time it was requested'),
      'payrollCalendarID?': type('string.uuid').describe(
        'Xero unique identifier for the payroll calendar of the employee',
      ),
      'updatedDateUTC?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('UTC timestamp of last update to the employee'),
      'createdDateUTC?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('UTC timestamp when the employee was created in Xero'),
      'jobTitle?': type('string').describe("Employee's job title"),
      'engagementType?': type('string').describe('Engagement type of the employee'),
      'fixedTermEndDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('End date for an employee with a fixed-term engagement type'),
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
    type({
      EmployeeID: type('string.uuid'),
      payrollCalendarID: type('string.uuid').describe(
        'Xero unique identifier for the payroll calendar of the employee',
      ),
      'payRunCalendarID?': type('string.uuid').describe(
        'Xero unique identifier for the payrun calendar for the employee (Deprecated in version 1.1.6)',
      ),
      startDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Start date of the employment (YYYY-MM-DD)'),
      engagementType: type('string').describe('Engagement type of the employee'),
      'fixedTermEndDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('End date for an employee with a fixed-term engagement type'),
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
  .input(type({ EmployeeID: type('string.uuid') }))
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
    type({
      EmployeeID: type('string.uuid'),
      'irdNumber?': type('string').describe('The IRD Number.'),
      'taxCode?': TaxCodeSchema,
      'specialTaxRatePercentage?': type('number').describe('Special tax rate percentage.'),
      'hasSpecialStudentLoanRate?': type('boolean').describe(
        'Does the employee have a special student loan rate?',
      ),
      'specialStudentLoanRatePercentage?': type('number').describe(
        'The employee student loan rate percentage.',
      ),
      'isEligibleForKiwiSaver?': type('boolean').describe(
        'The employee eligibility for KiwiSaver. Deprecated, replaced by kiwiSaverStatus. Omit this field from POST requests.',
      ),
      'esctRatePercentage?': type('number').describe(
        'Employer superannuation contribution tax rate.',
      ),
      'kiwiSaverContributions?': type(
        "'MakeContributions' | 'OptOut' | 'OnAContributionsHoliday' | 'OnASavingsSuspension' | 'NotCurrentlyAKiwiSaverMember'",
      ).describe(
        "Contribution Option which can be 'MakeContributions' 'OptOut', 'OnAContributionsHoliday', 'OnASavingsSuspension', 'NotCurrentlyAKiwiSaverMember' for employees without a KiwiSaver membership",
      ),
      'kiwiSaverStatus?': type(
        "'ActiveKiwiSaverMember' | 'AutomaticallyEnrolledIntoKiwiSaver' | 'EmployedForLessThan28Days' | 'NotRequiredToBeAutomaticallyEnrolled' | 'OptedIntoKiwiSaver' | 'NotEligibleForKiwiSaver'",
      ).describe(
        'KiwiSaver eligibility. Required in POST requests for all tax codes except WT and NSW.',
      ),
      'kiwiSaverEmployeeContributionRatePercentage?': type('number').describe(
        'Employee Contribution percentage.',
      ),
      'kiwiSaverEmployerContributionRatePercentage?': type('number').describe(
        'Employer Contribution percentage.',
      ),
      'kiwiSaverEmployerSalarySacrificeContributionRatePercentage?': type('number').describe(
        'Employer Contribution through Salary Sacrifice percentage.',
      ),
      'kiwiSaverOptOutDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Opt Out Date.'),
      'kiwiSaverContributionHolidayEndDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Contribution holiday expiry date or end date.'),
      'hasStudentLoanBalance?': type('boolean').describe(
        'Does the employee have a remaining student loan balance? Set a remaining balance if you have received a letter from IR.',
      ),
      'studentLoanBalance?': type('number').describe(
        "The employee's student loan balance shown on the letter from IR.",
      ),
      'studentLoanAsAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The date of the letter from IR.'),
      'registeredForGST?': type('boolean').describe(
        'Is the employee registered for GST? Required in POST requests when taxCode is WT.',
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
  .input(type({ EmployeeID: type('string.uuid') }))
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
  .input(type({ EmployeeID: type('string.uuid') }))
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
  .input(type({ EmployeeID: type('string.uuid') }))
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
    type({
      EmployeeID: type('string.uuid'),
      'leaveID?': type('string.uuid').describe('The Xero identifier for LeaveType'),
      leaveTypeID: type('string.uuid').describe('The Xero identifier for LeaveType'),
      description: type('string').describe('The description of the leave  (max length = 50)'),
      startDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Start date of the leave (YYYY-MM-DD)'),
      endDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('End date of the leave (YYYY-MM-DD)'),
      'periods?': type(LeavePeriodSchema)
        .array()
        .describe(
          'The leave period information. The StartDate, EndDate and NumberOfUnits needs to be specified when you do not want to calculate NumberOfUnits automatically. Using incorrect period StartDate and EndDate will result in automatic computation of the NumberOfUnits.',
        ),
      'updatedDateUTC?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('UTC timestamp of last update to the leave type note'),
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
    type({
      EmployeeID: type('string.uuid'),
      LeaveID: type('string.uuid'),
      'leaveID?': type('string.uuid').describe('The Xero identifier for LeaveType'),
      leaveTypeID: type('string.uuid').describe('The Xero identifier for LeaveType'),
      description: type('string').describe('The description of the leave  (max length = 50)'),
      startDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Start date of the leave (YYYY-MM-DD)'),
      endDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('End date of the leave (YYYY-MM-DD)'),
      'periods?': type(LeavePeriodSchema)
        .array()
        .describe(
          'The leave period information. The StartDate, EndDate and NumberOfUnits needs to be specified when you do not want to calculate NumberOfUnits automatically. Using incorrect period StartDate and EndDate will result in automatic computation of the NumberOfUnits.',
        ),
      'updatedDateUTC?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('UTC timestamp of last update to the leave type note'),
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
  .input(type({ EmployeeID: type('string.uuid'), LeaveID: type('string.uuid') }))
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
  .input(type({ EmployeeID: type('string.uuid') }))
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
    type({
      EmployeeID: type('string.uuid'),
      'startDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'endDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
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
    type({
      EmployeeID: type('string.uuid'),
      'includeHolidayPay?': type('boolean').describe(
        'Identifier if holiday pay will be included in each payslip',
      ),
      'holidayPayOpeningBalance?': type('number').describe(
        'Initial holiday pay balance. A percentage — usually 8% — of gross earnings since their last work anniversary.',
      ),
      'annualLeaveOpeningBalance?': type('number').describe(
        'Initial annual leave balance. The balance at their last anniversary, less any leave taken since then and excluding accrued annual leave.',
      ),
      'negativeAnnualLeaveBalancePaidAmount?': type('number').describe(
        'The dollar value of annual leave opening balance if negative.',
      ),
      'SickLeaveToAccrueAnnually?': type('number').describe(
        'Number of units accrued annually for sick leave. The type of units is determined by the property "TypeOfUnitsToAccrue" on the "Sick Leave" leave type',
      ),
      'SickLeaveMaximumToAccrue?': type('number').describe(
        'Maximum number of units accrued annually for sick leave. The type of units is determined by the property "TypeOfUnitsToAccrue" on the "Sick Leave" leave type',
      ),
      'sickLeaveOpeningBalance?': type('number').describe(
        "Initial sick leave balance. This will be positive unless they've taken sick leave in advance",
      ),
      'SickLeaveScheduleOfAccrual?': type('string').describe(
        'Set Schedule of Accrual Type for Sick Leave',
      ),
      'SickLeaveAnniversaryDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe(
        'If Sick Leave Schedule of Accrual is "OnAnniversaryDate", this is the date when entitled to Sick Leave. When null the Employee\'s start date is used as the anniversary date',
      ),
      'AnnualLeaveAnniversaryDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe(
        "The first date the employee will accrue Annual Leave. When null the Employee's start date is used as the anniversary date",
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
  .input(type({ EmployeeID: type('string.uuid') }))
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
    type({
      EmployeeID: type('string.uuid'),
      'leaveTypeID?': type('string.uuid').describe('The Xero identifier for leave type'),
      'scheduleOfAccrual?': type(
        "'AnnuallyAfter6Months' | 'OnAnniversaryDate' | 'PercentageOfGrossEarnings' | 'NoAccruals'",
      ).describe('The schedule of accrual'),
      'unitsAccruedAnnually?': type('number').describe(
        'The number of units accrued for the leave annually. This is 0 when the ScheduleOfAccrual chosen is "NoAccruals"',
      ),
      'typeOfUnitsToAccrue?': type('string').describe(
        'The type of units accrued for the leave annually',
      ),
      'maximumToAccrue?': type('number').describe(
        'The maximum number of units that can be accrued for the leave',
      ),
      'openingBalance?': type('number').describe(
        'The initial number of units assigned when the leave was added to the employee',
      ),
      'openingBalanceTypeOfUnits?': type('string').describe(
        'The type of units for the opening balance',
      ),
      'rateAccruedHourly?': type('number').describe('not supported in Payroll NZ'),
      'percentageOfGrossEarnings?': type('number').describe(
        'Specific for scheduleOfAccrual having percentage of gross earnings. Identifies how much percentage of gross earnings is accrued per pay period.',
      ),
      'includeHolidayPayEveryPay?': type('boolean').describe(
        'Specific to Holiday pay. Flag determining if pay for leave type is added on each pay run.',
      ),
      'showAnnualLeaveInAdvance?': type('boolean').describe(
        'Specific to Annual Leave. Flag to include leave available to take in advance in the balance in the payslip',
      ),
      'annualLeaveTotalAmountPaid?': type('number').describe(
        'Specific to Annual Leave. Annual leave balance in dollars',
      ),
      'scheduleOfAccrualDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The date when an employee becomes entitled to their accrual.'),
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
  .input(type({ EmployeeID: type('string.uuid') }))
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
    type({
      EmployeeID: type('string.uuid'),
      'paymentMethod?': type("'Cheque' | 'Electronically' | 'Manual'").describe(
        'The payment method code',
      ),
      'bankAccounts?': type(BankAccountSchema).array(),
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
  .input(type({ EmployeeID: type('string.uuid') }))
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
    type({
      EmployeeID: type('string.uuid'),
      'payTemplateEarningID?': type('string.uuid').describe(
        'The Xero identifier for the earnings template',
      ),
      'ratePerUnit?': type('number').describe('The rate per unit'),
      'numberOfUnits?': type('number').describe('The rate per unit'),
      'fixedAmount?': type('number').describe('The fixed amount per period'),
      'earningsRateID?': type('string.uuid').describe('The corresponding earnings rate identifier'),
      'name?': type('string').describe('The read-only name of the Earning Template.'),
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
    type({
      EmployeeID: type('string.uuid'),
      PayTemplateEarningID: type('string.uuid'),
      'payTemplateEarningID?': type('string.uuid').describe(
        'The Xero identifier for the earnings template',
      ),
      'ratePerUnit?': type('number').describe('The rate per unit'),
      'numberOfUnits?': type('number').describe('The rate per unit'),
      'fixedAmount?': type('number').describe('The fixed amount per period'),
      'earningsRateID?': type('string.uuid').describe('The corresponding earnings rate identifier'),
      'name?': type('string').describe('The read-only name of the Earning Template.'),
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
  .input(type({ EmployeeID: type('string.uuid'), PayTemplateEarningID: type('string.uuid') }))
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
  .input(type({ EmployeeID: type('string.uuid') }))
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
    type({
      EmployeeID: type('string.uuid'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      EmployeeID: type('string.uuid'),
      'salaryAndWagesID?': type('string.uuid').describe(
        'Xero unique identifier for a salary and wages record',
      ),
      earningsRateID: type('string.uuid').describe('Xero unique identifier for an earnings rate'),
      numberOfUnitsPerWeek: type('number').describe(
        'The Number of Units per week for the corresponding salary and wages',
      ),
      'ratePerUnit?': type('number').describe(
        'The rate of each unit for the corresponding salary and wages',
      ),
      numberOfUnitsPerDay: type('number').describe(
        'The Number of Units per day for the corresponding salary and wages',
      ),
      'daysPerWeek?': type('number').describe('The days per week for the salary.'),
      effectiveFrom: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The effective date of the corresponding salary and wages'),
      annualSalary: type('number').describe('The annual salary'),
      status: type("'Active' | 'Pending' | 'History'").describe(
        'The current status of the corresponding salary and wages',
      ),
      paymentType: type("'Salary' | 'Hourly'").describe(
        'The type of the payment of the corresponding salary and wages',
      ),
      'workPatternType?': type("'DaysAndHours' | 'RegularWeek'").describe(
        'The type of the Working Pattern of the corresponding salary and wages',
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
  .input(type({ EmployeeID: type('string.uuid'), SalaryAndWagesID: type('string.uuid') }))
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
    type({
      EmployeeID: type('string.uuid'),
      SalaryAndWagesID: type('string.uuid'),
      'salaryAndWagesID?': type('string.uuid').describe(
        'Xero unique identifier for a salary and wages record',
      ),
      earningsRateID: type('string.uuid').describe('Xero unique identifier for an earnings rate'),
      numberOfUnitsPerWeek: type('number').describe(
        'The Number of Units per week for the corresponding salary and wages',
      ),
      'ratePerUnit?': type('number').describe(
        'The rate of each unit for the corresponding salary and wages',
      ),
      numberOfUnitsPerDay: type('number').describe(
        'The Number of Units per day for the corresponding salary and wages',
      ),
      'daysPerWeek?': type('number').describe('The days per week for the salary.'),
      effectiveFrom: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The effective date of the corresponding salary and wages'),
      annualSalary: type('number').describe('The annual salary'),
      status: type("'Active' | 'Pending' | 'History'").describe(
        'The current status of the corresponding salary and wages',
      ),
      paymentType: type("'Salary' | 'Hourly'").describe(
        'The type of the payment of the corresponding salary and wages',
      ),
      'workPatternType?': type("'DaysAndHours' | 'RegularWeek'").describe(
        'The type of the Working Pattern of the corresponding salary and wages',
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
  .input(type({ EmployeeID: type('string.uuid'), SalaryAndWagesID: type('string.uuid') }))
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
  .input(type({ EmployeeID: type('string.uuid') }))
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
    type({
      EmployeeID: type('string.uuid'),
      effectiveFrom: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The effective date of the corresponding salary and wages'),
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
  .input(type({ EmployeeID: type('string.uuid'), EmployeeWorkingPatternID: type('string.uuid') }))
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
  .input(type({ EmployeeID: type('string.uuid'), EmployeeWorkingPatternID: type('string.uuid') }))
  .output(EmployeeLeaveObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
