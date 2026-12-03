import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'filter?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    .input(type({ EmployeeID: type('string.uuid') }))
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
    .output(EmploymentObjectSchema),
  getEmployeesEmployeeIDTax: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/Tax',
      tags: ['PayrollNz'],
      summary: 'Retrieves tax records for a specific employee',
      successDescription: 'search results matching criteria',
    })
    .input(type({ EmployeeID: type('string.uuid') }))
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
    .output(EmployeeTaxObjectSchema),
  getEmployeesEmployeeIDOpeningBalances: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/OpeningBalances',
      tags: ['PayrollNz'],
      summary: 'Retrieves the opening balance for a specific employee',
      successDescription: 'search results matching criteria',
    })
    .input(type({ EmployeeID: type('string.uuid') }))
    .output(EmployeeOpeningBalancesObjectSchema),
  postEmployeesEmployeeIDOpeningBalances: oc
    .route({
      method: 'POST',
      path: '/Employees/{EmployeeID}/OpeningBalances',
      tags: ['PayrollNz'],
      summary: 'Creates opening balances for a specific employee',
      successDescription: 'search results matching criteria',
    })
    .input(type({ EmployeeID: type('string.uuid') }))
    .output(EmployeeOpeningBalancesObjectSchema),
  getEmployeesEmployeeIDLeave: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/Leave',
      tags: ['PayrollNz'],
      summary: 'Retrieves leave records for a specific employee',
      successDescription: 'search results matching criteria',
    })
    .input(type({ EmployeeID: type('string.uuid') }))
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
    .output(EmployeeLeaveObjectSchema),
  deleteEmployeesEmployeeIDLeaveLeaveID: oc
    .route({
      method: 'DELETE',
      path: '/Employees/{EmployeeID}/Leave/{LeaveID}',
      tags: ['PayrollNz'],
      summary: 'Deletes a leave record for a specific employee',
      successDescription: 'successful response',
    })
    .input(type({ EmployeeID: type('string.uuid'), LeaveID: type('string.uuid') }))
    .output(EmployeeLeaveObjectSchema),
  getEmployeesEmployeeIDLeaveBalances: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/LeaveBalances',
      tags: ['PayrollNz'],
      summary: 'Retrieves leave balances for a specific employee',
      successDescription: 'search results matching criteria',
    })
    .input(type({ EmployeeID: type('string.uuid') }))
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
    .output(EmployeeLeaveSetupObjectSchema),
  getEmployeesEmployeeIDLeaveTypes: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/LeaveTypes',
      tags: ['PayrollNz'],
      summary: 'Retrieves leave types for a specific employee',
      successDescription: 'search results matching criteria',
    })
    .input(type({ EmployeeID: type('string.uuid') }))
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
    .output(EmployeeLeaveTypeObjectSchema),
  getEmployeesEmployeeIDPaymentMethods: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/PaymentMethods',
      tags: ['PayrollNz'],
      summary: 'Retrieves available payment methods for a specific employee',
      successDescription: 'search results matching criteria',
    })
    .input(type({ EmployeeID: type('string.uuid') }))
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
      type({
        EmployeeID: type('string.uuid'),
        'paymentMethod?': type("'Cheque' | 'Electronically' | 'Manual'").describe(
          'The payment method code',
        ),
        'bankAccounts?': type(BankAccountSchema).array(),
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
    .input(type({ EmployeeID: type('string.uuid') }))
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
      type({
        EmployeeID: type('string.uuid'),
        'payTemplateEarningID?': type('string.uuid').describe(
          'The Xero identifier for the earnings template',
        ),
        'ratePerUnit?': type('number').describe('The rate per unit'),
        'numberOfUnits?': type('number').describe('The rate per unit'),
        'fixedAmount?': type('number').describe('The fixed amount per period'),
        'earningsRateID?': type('string.uuid').describe(
          'The corresponding earnings rate identifier',
        ),
        'name?': type('string').describe('The read-only name of the Earning Template.'),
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
      type({
        EmployeeID: type('string.uuid'),
        PayTemplateEarningID: type('string.uuid'),
        'payTemplateEarningID?': type('string.uuid').describe(
          'The Xero identifier for the earnings template',
        ),
        'ratePerUnit?': type('number').describe('The rate per unit'),
        'numberOfUnits?': type('number').describe('The rate per unit'),
        'fixedAmount?': type('number').describe('The fixed amount per period'),
        'earningsRateID?': type('string.uuid').describe(
          'The corresponding earnings rate identifier',
        ),
        'name?': type('string').describe('The read-only name of the Earning Template.'),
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
    .input(type({ EmployeeID: type('string.uuid'), PayTemplateEarningID: type('string.uuid') }))
    .output(EarningsTemplateObjectSchema),
  postEmployeesEmployeeIDPayTemplateEarnings: oc
    .route({
      method: 'POST',
      path: '/Employees/{EmployeeID}/PayTemplateEarnings',
      tags: ['PayrollNz'],
      summary: 'Creates multiple employee earnings template records for a specific employee',
      successDescription: 'search results matching criteria',
    })
    .input(type({ EmployeeID: type('string.uuid') }))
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    .input(type({ deductionId: type('string.uuid') }))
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    .input(type({ id: type('string.uuid') }))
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    .input(type({ SuperannuationID: type('string.uuid') }))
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    .input(type({ EarningsRateID: type('string.uuid') }))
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ActiveOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .input(type({ LeaveTypeID: type('string.uuid') }))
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    .input(type({ ReimbursementID: type('string.uuid') }))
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter?': type('string'),
        'status?': type('string'),
        'startDate?': type('string'),
        'endDate?': type('string'),
        'sort?': type('string'),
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
    .input(type({ TimesheetID: type('string.uuid') }))
    .output(TimesheetObjectSchema),
  deleteTimesheetsTimesheetID: oc
    .route({
      method: 'DELETE',
      path: '/Timesheets/{TimesheetID}',
      tags: ['PayrollNz'],
      summary: 'Deletes a timesheet',
      successDescription: 'search results matching criteria',
    })
    .input(type({ TimesheetID: type('string.uuid') }))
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
      type({
        TimesheetID: type('string.uuid'),
        'timesheetLineID?': type('string.uuid').describe(
          'The Xero identifier for a Timesheet Line',
        ),
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The Date that this Timesheet Line is for (YYYY-MM-DD)'),
        earningsRateID: type('string.uuid').describe(
          'The Xero identifier for the Earnings Rate that the Timesheet is for',
        ),
        'trackingItemID?': type('string.uuid').describe(
          'The Xero identifier for the Tracking Item that the Timesheet is for',
        ),
        numberOfUnits: type('number').describe('The Number of Units of the Timesheet Line'),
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
    .input(type({ TimesheetID: type('string.uuid') }))
    .output(TimesheetObjectSchema),
  postTimesheetsTimesheetIDRevertToDraft: oc
    .route({
      method: 'POST',
      path: '/Timesheets/{TimesheetID}/RevertToDraft',
      tags: ['PayrollNz'],
      summary: 'Reverts a timesheet to draft',
      successDescription: 'search results matching criteria',
    })
    .input(type({ TimesheetID: type('string.uuid') }))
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
      type({
        TimesheetID: type('string.uuid'),
        TimesheetLineID: type('string.uuid'),
        'timesheetLineID?': type('string.uuid').describe(
          'The Xero identifier for a Timesheet Line',
        ),
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The Date that this Timesheet Line is for (YYYY-MM-DD)'),
        earningsRateID: type('string.uuid').describe(
          'The Xero identifier for the Earnings Rate that the Timesheet is for',
        ),
        'trackingItemID?': type('string.uuid').describe(
          'The Xero identifier for the Tracking Item that the Timesheet is for',
        ),
        numberOfUnits: type('number').describe('The Number of Units of the Timesheet Line'),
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
    .input(type({ TimesheetID: type('string.uuid'), TimesheetLineID: type('string.uuid') }))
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    .input(type({ PayrollCalendarID: type('string.uuid') }))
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
      type({
        EmployeeID: type('string.uuid'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    .input(type({ EmployeeID: type('string.uuid'), SalaryAndWagesID: type('string.uuid') }))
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
    .output(SalaryAndWageObjectSchema),
  deleteEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesID: oc
    .route({
      method: 'DELETE',
      path: '/Employees/{EmployeeID}/SalaryAndWages/{SalaryAndWagesID}',
      tags: ['PayrollNz'],
      summary: "Deletes an employee's salary and wages record",
      successDescription: 'deletion successful',
    })
    .input(type({ EmployeeID: type('string.uuid'), SalaryAndWagesID: type('string.uuid') }))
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': type("'Draft' | 'Posted'"),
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
    .input(type({ PayRunID: type('string.uuid') }))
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        PayRunID: type('string.uuid'),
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
    .input(type({ PaySlipID: type('string.uuid') }))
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
      type({
        PaySlipID: type('string.uuid'),
        'paySlipID?': type('string.uuid').describe('The Xero identifier for a PaySlip'),
        'employeeID?': type('string.uuid').describe('The Xero identifier for payroll employee'),
        'payRunID?': type('string.uuid').describe('The Xero identifier for the associated payrun'),
        'lastEdited?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The date payslip was last updated'),
        'firstName?': type('string').describe('Employee first name'),
        'lastName?': type('string').describe('Employee last name'),
        'totalEarnings?': type('number').describe(
          'Total earnings before any deductions. Same as gross earnings for NZ.',
        ),
        'grossEarnings?': type('number').describe(
          'Total earnings before any deductions. Same as total earnings for NZ.',
        ),
        'totalPay?': type('number').describe('The employee net pay'),
        'totalEmployerTaxes?': type('number').describe("The employer's tax obligation"),
        'totalEmployeeTaxes?': type('number').describe(
          "The part of an employee's earnings that is deducted for tax purposes",
        ),
        'totalDeductions?': type('number').describe(
          "Total amount subtracted from an employee's earnings to reach total pay",
        ),
        'totalReimbursements?': type('number').describe(
          'Total reimbursements are nontaxable payments to an employee used to repay out-of-pocket expenses when the person incurs those expenses through employment',
        ),
        'totalStatutoryDeductions?': type('number').describe(
          "Total amounts required by law to subtract from the employee's earnings",
        ),
        'totalSuperannuation?': type('number').describe(
          'Benefits (also called fringe benefits, perquisites or perks) are various non-earnings compensations provided to employees in addition to their normal earnings or salaries',
        ),
        'bacsHash?': type('string').describe('BACS Service User Number'),
        'paymentMethod?': type("'Cheque' | 'Electronically' | 'Manual'").describe(
          'The payment method code',
        ),
        'earningsLines?': EarningsLinesSchema,
        'leaveEarningsLines?': LeaveEarningsLinesSchema,
        'timesheetEarningsLines?': TimesheetEarningsLinesSchema,
        'deductionLines?': DeductionLinesSchema,
        'reimbursementLines?': ReimbursementLinesSchema,
        'leaveAccrualLines?': LeaveAccrualLinesSchema,
        'superannuationLines?': SuperannuationLinesSchema,
        'paymentLines?': PaymentLinesSchema,
        'employeeTaxLines?': TaxLinesSchema,
        'employerTaxLines?': TaxLinesSchema,
        'statutoryDeductionLines?': StatutoryDeductionLinesSchema,
        'taxSettings?': TaxSettingsSchema,
        'grossEarningsHistory?': GrossEarningsHistorySchema,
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
    .input(type({ EmployeeID: type('string.uuid') }))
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
      type({
        EmployeeID: type('string.uuid'),
        effectiveFrom: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The effective date of the corresponding salary and wages'),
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
    .input(type({ EmployeeID: type('string.uuid'), EmployeeWorkingPatternID: type('string.uuid') }))
    .output(EmployeeWorkingPatternWithWorkingWeeksObjectSchema),
  deleteEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternID: oc
    .route({
      method: 'DELETE',
      path: '/Employees/{EmployeeID}/Working-Patterns/{EmployeeWorkingPatternID}',
      tags: ['PayrollNz'],
      summary: "deletes employee's working patterns",
      successDescription: 'successful response',
    })
    .input(type({ EmployeeID: type('string.uuid'), EmployeeWorkingPatternID: type('string.uuid') }))
    .output(EmployeeLeaveObjectSchema),
}
