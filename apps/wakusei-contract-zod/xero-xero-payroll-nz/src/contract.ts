import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        filter: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        employeeID: z
          .uuid()
          .meta({
            description: 'Xero unique identifier for the employee',
            examples: ['d90457c4-f1be-4f2e-b4e3-f766390a7e30'],
          })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: 'Title of the employee', examples: ['Mrs'] })
          .exactOptional(),
        firstName: z.string().meta({ description: 'First name of employee', examples: ['Karen'] }),
        lastName: z.string().meta({ description: 'Last name of employee', examples: ['Jones'] }),
        dateOfBirth: z.iso
          .date()
          .meta({
            description: 'Date of birth of the employee (YYYY-MM-DD)',
            examples: ['2019-01-02'],
          }),
        address: AddressSchema,
        email: z
          .string()
          .meta({
            description: 'The email address for the employee',
            examples: ['developer@me.com'],
          })
          .exactOptional(),
        gender: z
          .enum(['M', 'F'])
          .meta({ description: 'The employee’s gender', examples: ['F'] })
          .exactOptional(),
        phoneNumber: z
          .string()
          .meta({ description: 'Employee phone number', examples: ['415-555-1212'] })
          .exactOptional(),
        startDate: z.iso
          .date()
          .meta({
            description: 'Employment start date of the employee at the time it was requested',
            examples: ['2020-01-19'],
          })
          .exactOptional(),
        endDate: z.iso
          .date()
          .meta({
            description: 'Employment end date of the employee at the time it was requested',
            examples: ['2020-01-19'],
          })
          .exactOptional(),
        payrollCalendarID: z
          .uuid()
          .meta({ description: 'Xero unique identifier for the payroll calendar of the employee' })
          .exactOptional(),
        updatedDateUTC: z.iso
          .datetime({ offset: true })
          .meta({ description: 'UTC timestamp of last update to the employee' })
          .exactOptional(),
        createdDateUTC: z.iso
          .datetime({ offset: true })
          .meta({ description: 'UTC timestamp when the employee was created in Xero' })
          .exactOptional(),
        jobTitle: z
          .string()
          .meta({ description: "Employee's job title", examples: ['General Manager'] })
          .exactOptional(),
        engagementType: z
          .string()
          .meta({ description: 'Engagement type of the employee', examples: ['Permanent'] })
          .exactOptional(),
        fixedTermEndDate: z.iso
          .date()
          .meta({
            description: 'End date for an employee with a fixed-term engagement type',
            examples: ['2020-01-19'],
          })
          .exactOptional(),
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        payrollCalendarID: z
          .uuid()
          .meta({ description: 'Xero unique identifier for the payroll calendar of the employee' }),
        payRunCalendarID: z
          .uuid()
          .meta({
            description:
              'Xero unique identifier for the payrun calendar for the employee (Deprecated in version 1.1.6)',
          })
          .exactOptional(),
        startDate: z.iso.date().meta({ description: 'Start date of the employment (YYYY-MM-DD)' }),
        engagementType: z
          .string()
          .meta({ description: 'Engagement type of the employee', examples: ['Permanent'] }),
        fixedTermEndDate: z.iso
          .date()
          .meta({
            description: 'End date for an employee with a fixed-term engagement type',
            examples: ['2020-01-19'],
          })
          .exactOptional(),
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        irdNumber: z
          .string()
          .meta({ description: 'The IRD Number.', examples: [111111111] })
          .exactOptional(),
        taxCode: TaxCodeSchema.exactOptional(),
        specialTaxRatePercentage: z
          .number()
          .meta({ description: 'Special tax rate percentage.', examples: [17.5] })
          .exactOptional(),
        hasSpecialStudentLoanRate: z
          .boolean()
          .meta({
            description: 'Does the employee have a special student loan rate?',
            examples: [true],
          })
          .exactOptional(),
        specialStudentLoanRatePercentage: z
          .number()
          .meta({ description: 'The employee student loan rate percentage.', examples: [2] })
          .exactOptional(),
        isEligibleForKiwiSaver: z
          .boolean()
          .meta({
            description:
              'The employee eligibility for KiwiSaver. Deprecated, replaced by kiwiSaverStatus. Omit this field from POST requests.',
            examples: [true],
            deprecated: true,
          })
          .exactOptional(),
        esctRatePercentage: z
          .number()
          .meta({ description: 'Employer superannuation contribution tax rate.', examples: [1] })
          .exactOptional(),
        kiwiSaverContributions: z
          .enum([
            'MakeContributions',
            'OptOut',
            'OnAContributionsHoliday',
            'OnASavingsSuspension',
            'NotCurrentlyAKiwiSaverMember',
          ])
          .meta({
            description:
              "Contribution Option which can be 'MakeContributions' 'OptOut', 'OnAContributionsHoliday', 'OnASavingsSuspension', 'NotCurrentlyAKiwiSaverMember' for employees without a KiwiSaver membership",
            examples: ['MakeContributions'],
          })
          .exactOptional(),
        kiwiSaverStatus: z
          .enum([
            'ActiveKiwiSaverMember',
            'AutomaticallyEnrolledIntoKiwiSaver',
            'EmployedForLessThan28Days',
            'NotRequiredToBeAutomaticallyEnrolled',
            'OptedIntoKiwiSaver',
            'NotEligibleForKiwiSaver',
          ])
          .meta({
            description:
              'KiwiSaver eligibility. Required in POST requests for all tax codes except WT and NSW.',
            examples: ['ActiveKiwiSaverMember'],
          })
          .exactOptional(),
        kiwiSaverEmployeeContributionRatePercentage: z
          .number()
          .meta({ description: 'Employee Contribution percentage.', examples: [4] })
          .exactOptional(),
        kiwiSaverEmployerContributionRatePercentage: z
          .number()
          .meta({ description: 'Employer Contribution percentage.', examples: [10] })
          .exactOptional(),
        kiwiSaverEmployerSalarySacrificeContributionRatePercentage: z
          .number()
          .meta({
            description: 'Employer Contribution through Salary Sacrifice percentage.',
            examples: [2],
          })
          .exactOptional(),
        kiwiSaverOptOutDate: z.iso
          .date()
          .meta({ description: 'Opt Out Date.', examples: ['2020-06-01T00:00:00'] })
          .exactOptional(),
        kiwiSaverContributionHolidayEndDate: z.iso
          .date()
          .meta({
            description: 'Contribution holiday expiry date or end date.',
            examples: ['2019-06-01T00:00:00'],
          })
          .exactOptional(),
        hasStudentLoanBalance: z
          .boolean()
          .meta({
            description:
              'Does the employee have a remaining student loan balance? Set a remaining balance if you have received a letter from IR.',
            examples: [false],
          })
          .exactOptional(),
        studentLoanBalance: z
          .number()
          .meta({
            description: "The employee's student loan balance shown on the letter from IR.",
            examples: [30],
          })
          .exactOptional(),
        studentLoanAsAt: z.iso
          .date()
          .meta({
            description: 'The date of the letter from IR.',
            examples: ['2020-07-01T00:00:00'],
          })
          .exactOptional(),
        registeredForGST: z
          .boolean()
          .meta({
            description:
              'Is the employee registered for GST? Required in POST requests when taxCode is WT.',
            examples: [true],
          })
          .exactOptional(),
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        leaveID: z
          .uuid()
          .meta({ description: 'The Xero identifier for LeaveType' })
          .exactOptional(),
        leaveTypeID: z.uuid().meta({ description: 'The Xero identifier for LeaveType' }),
        description: z
          .string()
          .meta({ description: 'The description of the leave  (max length = 50)' }),
        startDate: z.iso.date().meta({ description: 'Start date of the leave (YYYY-MM-DD)' }),
        endDate: z.iso.date().meta({ description: 'End date of the leave (YYYY-MM-DD)' }),
        periods: z
          .array(LeavePeriodSchema)
          .meta({
            description:
              'The leave period information. The StartDate, EndDate and NumberOfUnits needs to be specified when you do not want to calculate NumberOfUnits automatically. Using incorrect period StartDate and EndDate will result in automatic computation of the NumberOfUnits.',
          })
          .exactOptional(),
        updatedDateUTC: z.iso
          .datetime({ offset: true })
          .meta({ description: 'UTC timestamp of last update to the leave type note' })
          .exactOptional(),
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        LeaveID: z.uuid().meta({ examples: ['c4be24e5-e840-4c92-9eaa-2d86cd596314'] }),
        leaveID: z
          .uuid()
          .meta({ description: 'The Xero identifier for LeaveType' })
          .exactOptional(),
        leaveTypeID: z.uuid().meta({ description: 'The Xero identifier for LeaveType' }),
        description: z
          .string()
          .meta({ description: 'The description of the leave  (max length = 50)' }),
        startDate: z.iso.date().meta({ description: 'Start date of the leave (YYYY-MM-DD)' }),
        endDate: z.iso.date().meta({ description: 'End date of the leave (YYYY-MM-DD)' }),
        periods: z
          .array(LeavePeriodSchema)
          .meta({
            description:
              'The leave period information. The StartDate, EndDate and NumberOfUnits needs to be specified when you do not want to calculate NumberOfUnits automatically. Using incorrect period StartDate and EndDate will result in automatic computation of the NumberOfUnits.',
          })
          .exactOptional(),
        updatedDateUTC: z.iso
          .datetime({ offset: true })
          .meta({ description: 'UTC timestamp of last update to the leave type note' })
          .exactOptional(),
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        LeaveID: z.uuid().meta({ examples: ['c4be24e5-e840-4c92-9eaa-2d86cd596314'] }),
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        startDate: z.iso.date().exactOptional(),
        endDate: z.iso.date().exactOptional(),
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        includeHolidayPay: z
          .boolean()
          .meta({
            description: 'Identifier if holiday pay will be included in each payslip',
            examples: [false],
          })
          .exactOptional(),
        holidayPayOpeningBalance: z
          .number()
          .meta({
            description:
              'Initial holiday pay balance. A percentage — usually 8% — of gross earnings since their last work anniversary.',
            examples: [10.5],
          })
          .exactOptional(),
        annualLeaveOpeningBalance: z
          .number()
          .meta({
            description:
              'Initial annual leave balance. The balance at their last anniversary, less any leave taken since then and excluding accrued annual leave.',
            examples: [25.89],
          })
          .exactOptional(),
        negativeAnnualLeaveBalancePaidAmount: z
          .number()
          .meta({
            description: 'The dollar value of annual leave opening balance if negative.',
            examples: [10],
          })
          .exactOptional(),
        SickLeaveToAccrueAnnually: z
          .number()
          .meta({
            description:
              'Number of units accrued annually for sick leave. The type of units is determined by the property "TypeOfUnitsToAccrue" on the "Sick Leave" leave type',
            examples: [100.5],
          })
          .exactOptional(),
        SickLeaveMaximumToAccrue: z
          .number()
          .meta({
            description:
              'Maximum number of units accrued annually for sick leave. The type of units is determined by the property "TypeOfUnitsToAccrue" on the "Sick Leave" leave type',
            examples: [200.5],
          })
          .exactOptional(),
        sickLeaveOpeningBalance: z
          .number()
          .meta({
            description:
              "Initial sick leave balance. This will be positive unless they've taken sick leave in advance",
            examples: [10.5],
          })
          .exactOptional(),
        SickLeaveScheduleOfAccrual: z
          .string()
          .meta({
            description: 'Set Schedule of Accrual Type for Sick Leave',
            examples: ['OnAnniversaryDate'],
          })
          .exactOptional(),
        SickLeaveAnniversaryDate: z.iso
          .date()
          .meta({
            description:
              'If Sick Leave Schedule of Accrual is "OnAnniversaryDate", this is the date when entitled to Sick Leave. When null the Employee\'s start date is used as the anniversary date',
            examples: ['2020-01-19'],
          })
          .exactOptional(),
        AnnualLeaveAnniversaryDate: z.iso
          .date()
          .meta({
            description:
              "The first date the employee will accrue Annual Leave. When null the Employee's start date is used as the anniversary date",
            examples: ['2020-01-19'],
          })
          .exactOptional(),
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        leaveTypeID: z
          .uuid()
          .meta({ description: 'The Xero identifier for leave type' })
          .exactOptional(),
        scheduleOfAccrual: z
          .enum([
            'AnnuallyAfter6Months',
            'OnAnniversaryDate',
            'PercentageOfGrossEarnings',
            'NoAccruals',
          ])
          .meta({ description: 'The schedule of accrual' })
          .exactOptional(),
        unitsAccruedAnnually: z
          .number()
          .meta({
            description:
              'The number of units accrued for the leave annually. This is 0 when the ScheduleOfAccrual chosen is "NoAccruals"',
          })
          .exactOptional(),
        typeOfUnitsToAccrue: z
          .string()
          .meta({ description: 'The type of units accrued for the leave annually' })
          .exactOptional(),
        maximumToAccrue: z
          .number()
          .meta({ description: 'The maximum number of units that can be accrued for the leave' })
          .exactOptional(),
        openingBalance: z
          .number()
          .meta({
            description:
              'The initial number of units assigned when the leave was added to the employee',
          })
          .exactOptional(),
        openingBalanceTypeOfUnits: z
          .string()
          .meta({ description: 'The type of units for the opening balance' })
          .exactOptional(),
        rateAccruedHourly: z
          .number()
          .meta({ description: 'not supported in Payroll NZ' })
          .exactOptional(),
        percentageOfGrossEarnings: z
          .number()
          .meta({
            description:
              'Specific for scheduleOfAccrual having percentage of gross earnings. Identifies how much percentage of gross earnings is accrued per pay period.',
          })
          .exactOptional(),
        includeHolidayPayEveryPay: z
          .boolean()
          .meta({
            description:
              'Specific to Holiday pay. Flag determining if pay for leave type is added on each pay run.',
          })
          .exactOptional(),
        showAnnualLeaveInAdvance: z
          .boolean()
          .meta({
            description:
              'Specific to Annual Leave. Flag to include leave available to take in advance in the balance in the payslip',
          })
          .exactOptional(),
        annualLeaveTotalAmountPaid: z
          .number()
          .meta({ description: 'Specific to Annual Leave. Annual leave balance in dollars' })
          .exactOptional(),
        scheduleOfAccrualDate: z.iso
          .date()
          .meta({
            description: 'The date when an employee becomes entitled to their accrual.',
            examples: ['2020-01-19'],
          })
          .exactOptional(),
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        paymentMethod: z
          .enum(['Cheque', 'Electronically', 'Manual'])
          .meta({ description: 'The payment method code' })
          .exactOptional(),
        bankAccounts: z.array(BankAccountSchema).exactOptional(),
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        payTemplateEarningID: z
          .uuid()
          .meta({ description: 'The Xero identifier for the earnings template' })
          .exactOptional(),
        ratePerUnit: z.number().meta({ description: 'The rate per unit' }).exactOptional(),
        numberOfUnits: z.number().meta({ description: 'The rate per unit' }).exactOptional(),
        fixedAmount: z
          .number()
          .meta({ description: 'The fixed amount per period' })
          .exactOptional(),
        earningsRateID: z
          .uuid()
          .meta({ description: 'The corresponding earnings rate identifier' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The read-only name of the Earning Template.' })
          .exactOptional(),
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        PayTemplateEarningID: z.uuid().meta({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
        payTemplateEarningID: z
          .uuid()
          .meta({ description: 'The Xero identifier for the earnings template' })
          .exactOptional(),
        ratePerUnit: z.number().meta({ description: 'The rate per unit' }).exactOptional(),
        numberOfUnits: z.number().meta({ description: 'The rate per unit' }).exactOptional(),
        fixedAmount: z
          .number()
          .meta({ description: 'The fixed amount per period' })
          .exactOptional(),
        earningsRateID: z
          .uuid()
          .meta({ description: 'The corresponding earnings rate identifier' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The read-only name of the Earning Template.' })
          .exactOptional(),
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        PayTemplateEarningID: z.uuid().meta({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(z.object({ deductionId: z.uuid() }))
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(z.object({ id: z.uuid() }))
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(z.object({ SuperannuationID: z.uuid() }))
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(z.object({ EarningsRateID: z.uuid() }))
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ActiveOnly: z.stringbool().exactOptional(),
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
    .input(z.object({ LeaveTypeID: z.uuid() }))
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(z.object({ ReimbursementID: z.uuid() }))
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        status: z.string().exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        sort: z.string().exactOptional(),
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
    .input(z.object({ TimesheetID: z.uuid() }))
    .output(TimesheetObjectSchema),
  deleteTimesheetsTimesheetID: oc
    .route({
      method: 'DELETE',
      path: '/Timesheets/{TimesheetID}',
      tags: ['PayrollNz'],
      summary: 'Deletes a timesheet',
      successDescription: 'search results matching criteria',
    })
    .input(z.object({ TimesheetID: z.uuid() }))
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
      z.object({
        TimesheetID: z.uuid(),
        timesheetLineID: z
          .uuid()
          .meta({ description: 'The Xero identifier for a Timesheet Line' })
          .exactOptional(),
        date: z.iso
          .date()
          .meta({ description: 'The Date that this Timesheet Line is for (YYYY-MM-DD)' }),
        earningsRateID: z
          .uuid()
          .meta({
            description: 'The Xero identifier for the Earnings Rate that the Timesheet is for',
          }),
        trackingItemID: z
          .uuid()
          .meta({
            description: 'The Xero identifier for the Tracking Item that the Timesheet is for',
          })
          .exactOptional(),
        numberOfUnits: z
          .number()
          .meta({ description: 'The Number of Units of the Timesheet Line' }),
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
    .input(z.object({ TimesheetID: z.uuid() }))
    .output(TimesheetObjectSchema),
  postTimesheetsTimesheetIDRevertToDraft: oc
    .route({
      method: 'POST',
      path: '/Timesheets/{TimesheetID}/RevertToDraft',
      tags: ['PayrollNz'],
      summary: 'Reverts a timesheet to draft',
      successDescription: 'search results matching criteria',
    })
    .input(z.object({ TimesheetID: z.uuid() }))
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
      z.object({
        TimesheetID: z.uuid(),
        TimesheetLineID: z.uuid(),
        timesheetLineID: z
          .uuid()
          .meta({ description: 'The Xero identifier for a Timesheet Line' })
          .exactOptional(),
        date: z.iso
          .date()
          .meta({ description: 'The Date that this Timesheet Line is for (YYYY-MM-DD)' }),
        earningsRateID: z
          .uuid()
          .meta({
            description: 'The Xero identifier for the Earnings Rate that the Timesheet is for',
          }),
        trackingItemID: z
          .uuid()
          .meta({
            description: 'The Xero identifier for the Tracking Item that the Timesheet is for',
          })
          .exactOptional(),
        numberOfUnits: z
          .number()
          .meta({ description: 'The Number of Units of the Timesheet Line' }),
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
    .input(z.object({ TimesheetID: z.uuid(), TimesheetLineID: z.uuid() }))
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(z.object({ PayrollCalendarID: z.uuid() }))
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        salaryAndWagesID: z
          .uuid()
          .meta({ description: 'Xero unique identifier for a salary and wages record' })
          .exactOptional(),
        earningsRateID: z
          .uuid()
          .meta({ description: 'Xero unique identifier for an earnings rate' }),
        numberOfUnitsPerWeek: z
          .number()
          .meta({
            description: 'The Number of Units per week for the corresponding salary and wages',
          }),
        ratePerUnit: z
          .number()
          .meta({ description: 'The rate of each unit for the corresponding salary and wages' })
          .exactOptional(),
        numberOfUnitsPerDay: z
          .number()
          .meta({
            description: 'The Number of Units per day for the corresponding salary and wages',
          }),
        daysPerWeek: z
          .number()
          .meta({ description: 'The days per week for the salary.' })
          .exactOptional(),
        effectiveFrom: z.iso
          .date()
          .meta({ description: 'The effective date of the corresponding salary and wages' }),
        annualSalary: z.number().meta({ description: 'The annual salary' }),
        status: z
          .enum(['Active', 'Pending', 'History'])
          .meta({ description: 'The current status of the corresponding salary and wages' }),
        paymentType: z
          .enum(['Salary', 'Hourly'])
          .meta({ description: 'The type of the payment of the corresponding salary and wages' }),
        workPatternType: z
          .enum(['DaysAndHours', 'RegularWeek'])
          .meta({
            description: 'The type of the Working Pattern of the corresponding salary and wages',
          })
          .exactOptional(),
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        SalaryAndWagesID: z.uuid().meta({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        SalaryAndWagesID: z.uuid().meta({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
        salaryAndWagesID: z
          .uuid()
          .meta({ description: 'Xero unique identifier for a salary and wages record' })
          .exactOptional(),
        earningsRateID: z
          .uuid()
          .meta({ description: 'Xero unique identifier for an earnings rate' }),
        numberOfUnitsPerWeek: z
          .number()
          .meta({
            description: 'The Number of Units per week for the corresponding salary and wages',
          }),
        ratePerUnit: z
          .number()
          .meta({ description: 'The rate of each unit for the corresponding salary and wages' })
          .exactOptional(),
        numberOfUnitsPerDay: z
          .number()
          .meta({
            description: 'The Number of Units per day for the corresponding salary and wages',
          }),
        daysPerWeek: z
          .number()
          .meta({ description: 'The days per week for the salary.' })
          .exactOptional(),
        effectiveFrom: z.iso
          .date()
          .meta({ description: 'The effective date of the corresponding salary and wages' }),
        annualSalary: z.number().meta({ description: 'The annual salary' }),
        status: z
          .enum(['Active', 'Pending', 'History'])
          .meta({ description: 'The current status of the corresponding salary and wages' }),
        paymentType: z
          .enum(['Salary', 'Hourly'])
          .meta({ description: 'The type of the payment of the corresponding salary and wages' }),
        workPatternType: z
          .enum(['DaysAndHours', 'RegularWeek'])
          .meta({
            description: 'The type of the Working Pattern of the corresponding salary and wages',
          })
          .exactOptional(),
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        SalaryAndWagesID: z.uuid().meta({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        status: z.enum(['Draft', 'Posted']).exactOptional(),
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
    .input(z.object({ PayRunID: z.uuid() }))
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        PayRunID: z.uuid(),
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
    .input(z.object({ PaySlipID: z.uuid() }))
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
      z.object({
        PaySlipID: z.uuid(),
        paySlipID: z
          .uuid()
          .meta({ description: 'The Xero identifier for a PaySlip' })
          .exactOptional(),
        employeeID: z
          .uuid()
          .meta({ description: 'The Xero identifier for payroll employee' })
          .exactOptional(),
        payRunID: z
          .uuid()
          .meta({ description: 'The Xero identifier for the associated payrun' })
          .exactOptional(),
        lastEdited: z.iso
          .date()
          .meta({ description: 'The date payslip was last updated' })
          .exactOptional(),
        firstName: z.string().meta({ description: 'Employee first name' }).exactOptional(),
        lastName: z.string().meta({ description: 'Employee last name' }).exactOptional(),
        totalEarnings: z
          .number()
          .meta({
            description: 'Total earnings before any deductions. Same as gross earnings for NZ.',
          })
          .exactOptional(),
        grossEarnings: z
          .number()
          .meta({
            description: 'Total earnings before any deductions. Same as total earnings for NZ.',
          })
          .exactOptional(),
        totalPay: z.number().meta({ description: 'The employee net pay' }).exactOptional(),
        totalEmployerTaxes: z
          .number()
          .meta({ description: "The employer's tax obligation" })
          .exactOptional(),
        totalEmployeeTaxes: z
          .number()
          .meta({
            description: "The part of an employee's earnings that is deducted for tax purposes",
          })
          .exactOptional(),
        totalDeductions: z
          .number()
          .meta({
            description: "Total amount subtracted from an employee's earnings to reach total pay",
          })
          .exactOptional(),
        totalReimbursements: z
          .number()
          .meta({
            description:
              'Total reimbursements are nontaxable payments to an employee used to repay out-of-pocket expenses when the person incurs those expenses through employment',
          })
          .exactOptional(),
        totalStatutoryDeductions: z
          .number()
          .meta({
            description: "Total amounts required by law to subtract from the employee's earnings",
          })
          .exactOptional(),
        totalSuperannuation: z
          .number()
          .meta({
            description:
              'Benefits (also called fringe benefits, perquisites or perks) are various non-earnings compensations provided to employees in addition to their normal earnings or salaries',
          })
          .exactOptional(),
        bacsHash: z.string().meta({ description: 'BACS Service User Number' }).exactOptional(),
        paymentMethod: z
          .enum(['Cheque', 'Electronically', 'Manual'])
          .meta({ description: 'The payment method code' })
          .exactOptional(),
        earningsLines: EarningsLinesSchema.exactOptional(),
        leaveEarningsLines: LeaveEarningsLinesSchema.exactOptional(),
        timesheetEarningsLines: TimesheetEarningsLinesSchema.exactOptional(),
        deductionLines: DeductionLinesSchema.exactOptional(),
        reimbursementLines: ReimbursementLinesSchema.exactOptional(),
        leaveAccrualLines: LeaveAccrualLinesSchema.exactOptional(),
        superannuationLines: SuperannuationLinesSchema.exactOptional(),
        paymentLines: PaymentLinesSchema.exactOptional(),
        employeeTaxLines: TaxLinesSchema.exactOptional(),
        employerTaxLines: TaxLinesSchema.exactOptional(),
        statutoryDeductionLines: StatutoryDeductionLinesSchema.exactOptional(),
        taxSettings: TaxSettingsSchema.exactOptional(),
        grossEarningsHistory: GrossEarningsHistorySchema.exactOptional(),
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        effectiveFrom: z.iso
          .date()
          .meta({ description: 'The effective date of the corresponding salary and wages' }),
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        EmployeeWorkingPatternID: z
          .uuid()
          .meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09f3b118db9c'] }),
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
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        EmployeeWorkingPatternID: z
          .uuid()
          .meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09f3b118db9c'] }),
      }),
    )
    .output(EmployeeLeaveObjectSchema),
}
