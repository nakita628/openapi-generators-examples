import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AddressSchema,
  BankAccountSchema,
  BenefitObjectSchema,
  BenefitSchema,
  BenefitsSchema,
  ContractsSchema,
  DeductionObjectSchema,
  DeductionSchema,
  DeductionsSchema,
  EarningsOrderObjectSchema,
  EarningsOrdersSchema,
  EarningsRateObjectSchema,
  EarningsRateSchema,
  EarningsRatesSchema,
  EarningsTemplateObjectSchema,
  EmployeeLeaveBalancesSchema,
  EmployeeLeaveObjectSchema,
  EmployeeLeaveTypeObjectSchema,
  EmployeeLeaveTypesSchema,
  EmployeeLeavesSchema,
  EmployeeObjectSchema,
  EmployeeOpeningBalancesObjectSchema,
  EmployeePayTemplateObjectSchema,
  EmployeePayTemplatesSchema,
  EmployeeSchema,
  EmployeeStatutoryLeaveBalanceObjectSchema,
  EmployeeStatutoryLeavesSummariesSchema,
  EmployeeStatutorySickLeaveObjectSchema,
  EmployeeStatutorySickLeaveSchema,
  EmployeeTaxObjectSchema,
  EmployeesSchema,
  EmploymentObjectSchema,
  LeavePeriodSchema,
  LeavePeriodsSchema,
  LeaveTypeObjectSchema,
  LeaveTypeSchema,
  LeaveTypesSchema,
  NICategoryLetterSchema,
  NICategorySchema,
  PayRunCalendarObjectSchema,
  PayRunCalendarSchema,
  PayRunCalendarsSchema,
  PayRunObjectSchema,
  PayRunsSchema,
  PaymentMethodObjectSchema,
  PayslipObjectSchema,
  PayslipsSchema,
  ReimbursementObjectSchema,
  ReimbursementSchema,
  ReimbursementsSchema,
  SalaryAndWageObjectSchema,
  SalaryAndWagesSchema,
  SettingsSchema,
  TimesheetLineObjectSchema,
  TimesheetLineSchema,
  TimesheetObjectSchema,
  TimesheetSchema,
  TimesheetsSchema,
  TrackingCategoriesSchema,
} from './components'

export const contract = {
  getEmployees: oc
    .route({
      method: 'GET',
      path: '/Employees',
      tags: ['PayrollUk'],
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
      tags: ['PayrollUk'],
      summary: 'Creates employees',
      successDescription: 'search results matching criteria',
    })
    .input(EmployeeSchema)
    .output(EmployeeObjectSchema),
  getEmployeesEmployeeID: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}',
      tags: ['PayrollUk'],
      summary: 'Retrieves specific employees by using a unique employee ID',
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
      tags: ['PayrollUk'],
      summary: "Updates a specific employee's detail",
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
        title: z.string().meta({ description: 'Title of the employee', examples: ['Mrs'] }),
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
        gender: z.enum(['M', 'F']).meta({ description: 'The employee’s gender', examples: ['F'] }),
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
        niCategory: NICategoryLetterSchema.exactOptional(),
        niCategories: z
          .array(NICategorySchema)
          .meta({ description: "The employee's NI categories" })
          .exactOptional(),
        nationalInsuranceNumber: z
          .string()
          .meta({
            description: 'National insurance number of the employee',
            examples: ['AB123456C'],
          })
          .exactOptional(),
        isOffPayrollWorker: z
          .boolean()
          .meta({ description: 'Whether the employee is an off payroll worker' })
          .exactOptional(),
        contracts: z
          .array(ContractsSchema)
          .meta({ description: "The employee's contracts" })
          .exactOptional(),
      }),
    )
    .output(EmployeeObjectSchema),
  postEmployeesEmployeeIDEmployment: oc
    .route({
      method: 'POST',
      path: '/Employees/{EmployeeID}/Employment',
      tags: ['PayrollUk'],
      summary: 'Creates employment detail for a specific employee using a unique employee ID',
      successDescription: 'search results matching criteria',
    })
    .input(
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        payrollCalendarID: z
          .uuid()
          .meta({ description: 'Xero unique identifier for the payroll calendar of the employee' }),
        startDate: z.iso.date().meta({ description: 'Start date of the employment (YYYY-MM-DD)' }),
        employeeNumber: z
          .string()
          .meta({ description: 'The employment number of the employee', examples: [7] }),
        niCategory: NICategoryLetterSchema.exactOptional(),
        niCategories: z
          .array(NICategorySchema)
          .meta({ description: "The employee's NI categories" }),
        contracts: z
          .array(ContractsSchema)
          .meta({ description: "The employee's contracts" })
          .exactOptional(),
      }),
    )
    .output(EmploymentObjectSchema),
  getEmployeesEmployeeIDTax: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/Tax',
      tags: ['PayrollUk'],
      summary: 'Retrieves tax records for a specific employee using a unique employee ID',
      successDescription: 'search results matching criteria',
    })
    .input(
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    )
    .output(EmployeeTaxObjectSchema),
  getEmployeesEmployeeIDUkopeningbalances: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/ukopeningbalances',
      tags: ['PayrollUk'],
      summary: "Retrieves a specific employee's openingbalances using a unique employee ID",
      successDescription: 'search results matching criteria',
    })
    .input(
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    )
    .output(EmployeeOpeningBalancesObjectSchema),
  postEmployeesEmployeeIDUkopeningbalances: oc
    .route({
      method: 'POST',
      path: '/Employees/{EmployeeID}/ukopeningbalances',
      tags: ['PayrollUk'],
      summary: 'Creates an opening balance for a specific employee',
      successDescription: 'search results matching criteria',
    })
    .input(
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        statutoryAdoptionPay: z
          .number()
          .meta({
            description:
              'The total accumulated statutory adoption pay amount received by the employee for current fiscal year to date',
          })
          .exactOptional(),
        statutoryMaternityPay: z
          .number()
          .meta({
            description:
              'The total accumulated statutory maternity pay amount received by the employee for current fiscal year to date',
          })
          .exactOptional(),
        statutoryPaternityPay: z
          .number()
          .meta({
            description:
              'The total accumulated statutory paternity pay amount received by the employee for current fiscal year to date',
          })
          .exactOptional(),
        statutorySharedParentalPay: z
          .number()
          .meta({
            description:
              'The total accumulated statutory shared parental pay amount received by the employee for current fiscal year to date',
          })
          .exactOptional(),
        statutorySickPay: z
          .number()
          .meta({
            description:
              'The total accumulated statutory sick pay amount received by the employee for current fiscal year to date',
          })
          .exactOptional(),
        priorEmployeeNumber: z
          .number()
          .meta({
            description: "The unique employee number issued by the employee's former employer",
          })
          .exactOptional(),
      }),
    )
    .output(EmployeeOpeningBalancesObjectSchema),
  putEmployeesEmployeeIDUkopeningbalances: oc
    .route({
      method: 'PUT',
      path: '/Employees/{EmployeeID}/ukopeningbalances',
      tags: ['PayrollUk'],
      summary: "Updates a specific employee's opening balances",
      successDescription: 'successful response',
    })
    .input(
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        statutoryAdoptionPay: z
          .number()
          .meta({
            description:
              'The total accumulated statutory adoption pay amount received by the employee for current fiscal year to date',
          })
          .exactOptional(),
        statutoryMaternityPay: z
          .number()
          .meta({
            description:
              'The total accumulated statutory maternity pay amount received by the employee for current fiscal year to date',
          })
          .exactOptional(),
        statutoryPaternityPay: z
          .number()
          .meta({
            description:
              'The total accumulated statutory paternity pay amount received by the employee for current fiscal year to date',
          })
          .exactOptional(),
        statutorySharedParentalPay: z
          .number()
          .meta({
            description:
              'The total accumulated statutory shared parental pay amount received by the employee for current fiscal year to date',
          })
          .exactOptional(),
        statutorySickPay: z
          .number()
          .meta({
            description:
              'The total accumulated statutory sick pay amount received by the employee for current fiscal year to date',
          })
          .exactOptional(),
        priorEmployeeNumber: z
          .number()
          .meta({
            description: "The unique employee number issued by the employee's former employer",
          })
          .exactOptional(),
      }),
    )
    .output(EmployeeOpeningBalancesObjectSchema),
  getEmployeesEmployeeIDLeave: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/Leave',
      tags: ['PayrollUk'],
      summary: "Retrieves a specific employee's leave records using a unique employee ID",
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
      tags: ['PayrollUk'],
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
  getEmployeesEmployeeIDLeaveLeaveID: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/Leave/{LeaveID}',
      tags: ['PayrollUk'],
      summary: "Retrieves a specific employee's leave record using a unique employee ID",
      successDescription: 'search results matching criteria',
    })
    .input(
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        LeaveID: z.uuid().meta({ examples: ['c4be24e5-e840-4c92-9eaa-2d86cd596314'] }),
      }),
    )
    .output(EmployeeLeaveObjectSchema),
  putEmployeesEmployeeIDLeaveLeaveID: oc
    .route({
      method: 'PUT',
      path: '/Employees/{EmployeeID}/Leave/{LeaveID}',
      tags: ['PayrollUk'],
      summary: "Updates a specific employee's leave records",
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
      tags: ['PayrollUk'],
      summary: "Deletes a specific employee's leave record",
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
      tags: ['PayrollUk'],
      summary: "Retrieves a specific employee's leave balances using a unique employee ID",
      successDescription: 'search results matching criteria',
    })
    .input(
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    )
    .output(EmployeeLeaveBalancesSchema),
  getEmployeesEmployeeIDStatutoryLeaveBalance: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/StatutoryLeaveBalance',
      tags: ['PayrollUk'],
      summary: "Retrieves a specific employee's leave balances using a unique employee ID",
      successDescription: 'search results matching criteria',
    })
    .input(
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        LeaveType: z.string().exactOptional(),
        AsOfDate: z.iso.date().exactOptional(),
      }),
    )
    .output(EmployeeStatutoryLeaveBalanceObjectSchema),
  getStatutoryLeavesSummaryEmployeeID: oc
    .route({
      method: 'GET',
      path: '/StatutoryLeaves/Summary/{EmployeeID}',
      tags: ['PayrollUk'],
      summary:
        "Retrieves a specific employee's summary of statutory leaves using a unique employee ID",
      successDescription: 'search results matching criteria',
    })
    .input(
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        activeOnly: z.stringbool().exactOptional(),
      }),
    )
    .output(EmployeeStatutoryLeavesSummariesSchema),
  postStatutoryLeavesSick: oc
    .route({
      method: 'POST',
      path: '/StatutoryLeaves/Sick',
      tags: ['PayrollUk'],
      summary: 'Creates statutory sick leave records',
      successDescription: 'search results matching criteria',
    })
    .input(EmployeeStatutorySickLeaveSchema)
    .output(EmployeeStatutorySickLeaveObjectSchema),
  getStatutoryLeavesSickStatutorySickLeaveID: oc
    .route({
      method: 'GET',
      path: '/StatutoryLeaves/Sick/{StatutorySickLeaveID}',
      tags: ['PayrollUk'],
      summary: 'Retrieves a statutory sick leave for an employee',
      successDescription: 'search results matching criteria',
    })
    .input(
      z.object({
        StatutorySickLeaveID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    )
    .output(EmployeeStatutorySickLeaveObjectSchema),
  getEmployeesEmployeeIDLeavePeriods: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/LeavePeriods',
      tags: ['PayrollUk'],
      summary: "Retrieves a specific employee's leave periods using a unique employee ID",
      successDescription: 'search results matching criteria',
    })
    .input(
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['00000000-0000-0000-0000-000000000000'] }),
        startDate: z.iso.date().exactOptional(),
        endDate: z.iso.date().exactOptional(),
      }),
    )
    .output(LeavePeriodsSchema),
  getEmployeesEmployeeIDLeaveTypes: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/LeaveTypes',
      tags: ['PayrollUk'],
      summary: "Retrieves a specific employee's leave types using a unique employee ID",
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
      tags: ['PayrollUk'],
      summary: 'Creates employee leave type records',
      successDescription: 'search results matching criteria',
    })
    .input(
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        leaveTypeID: z.uuid().meta({ description: 'The Xero identifier for leave type' }),
        scheduleOfAccrual: z
          .enum(['BeginningOfCalendarYear', 'OnAnniversaryDate', 'EachPayPeriod', 'OnHourWorked'])
          .meta({ description: 'The schedule of accrual' }),
        hoursAccruedAnnually: z
          .number()
          .meta({
            description:
              'The number of hours accrued for the leave annually. This is 0 when the scheduleOfAccrual chosen is "OnHourWorked"',
          })
          .exactOptional(),
        maximumToAccrue: z
          .number()
          .meta({ description: 'The maximum number of hours that can be accrued for the leave' })
          .exactOptional(),
        openingBalance: z
          .number()
          .meta({
            description:
              'The initial number of hours assigned when the leave was added to the employee',
          })
          .exactOptional(),
        rateAccruedHourly: z
          .number()
          .meta({
            description:
              'The number of hours added to the leave balance for every hour worked by the employee. This is normally 0, unless the scheduleOfAccrual chosen is "OnHourWorked"',
          })
          .exactOptional(),
        scheduleOfAccrualDate: z.iso
          .date()
          .meta({
            description:
              'The date when an employee becomes entitled to their accrual. Only applicable when scheduleOfAccrual is "OnAnniversaryDate"',
            examples: ['2024-04-01'],
          })
          .exactOptional(),
      }),
    )
    .output(EmployeeLeaveTypeObjectSchema),
  getEmployeesEmployeeIDPaymentMethods: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/PaymentMethods',
      tags: ['PayrollUk'],
      summary: "Retrieves a specific employee's payment method using a unique employee ID",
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
      tags: ['PayrollUk'],
      summary: 'Creates an employee payment method',
      successDescription: 'search results matching criteria',
    })
    .input(
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        paymentMethod: z
          .enum(['Cheque', 'Electronically', 'Manual'])
          .meta({ description: 'The payment method code' }),
        bankAccounts: z.array(BankAccountSchema).exactOptional(),
      }),
    )
    .output(PaymentMethodObjectSchema),
  getEmployeesEmployeeIDPayTemplates: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/PayTemplates',
      tags: ['PayrollUk'],
      summary: 'Retrieves a specific employee pay templates using a unique employee ID',
      successDescription: 'search results matching criteria',
    })
    .input(
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    )
    .output(EmployeePayTemplateObjectSchema),
  postEmployeesEmployeeIDPayTemplatesEarnings: oc
    .route({
      method: 'POST',
      path: '/Employees/{EmployeeID}/PayTemplates/earnings',
      tags: ['PayrollUk'],
      summary: 'Creates an earnings template records for a specific employee',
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
      path: '/Employees/{EmployeeID}/PayTemplates/earnings/{PayTemplateEarningID}',
      tags: ['PayrollUk'],
      summary: "Updates a specific employee's earnings template records",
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
      path: '/Employees/{EmployeeID}/PayTemplates/earnings/{PayTemplateEarningID}',
      tags: ['PayrollUk'],
      summary: "Deletes a specific employee's earnings template record",
      successDescription: 'deletion successful',
    })
    .input(
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        PayTemplateEarningID: z.uuid().meta({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
      }),
    ),
  postEmployeesEmployeeIDPaytemplateearnings: oc
    .route({
      method: 'POST',
      path: '/Employees/{EmployeeID}/paytemplateearnings',
      tags: ['PayrollUk'],
      summary:
        'Creates multiple earnings template records for a specific employee using a unique employee ID',
      successDescription: 'search results matching criteria',
    })
    .input(
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    )
    .output(EmployeePayTemplatesSchema),
  getBenefits: oc
    .route({
      method: 'GET',
      path: '/Benefits',
      tags: ['PayrollUk'],
      summary: 'Retrieves employee benefits',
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
    .output(BenefitsSchema),
  postBenefits: oc
    .route({
      method: 'POST',
      path: '/Benefits',
      tags: ['PayrollUk'],
      summary: 'Creates a new employee benefit',
      successDescription: 'search results matching criteria',
    })
    .input(BenefitSchema)
    .output(BenefitObjectSchema),
  getBenefitsId: oc
    .route({
      method: 'GET',
      path: '/Benefits/{id}',
      tags: ['PayrollUk'],
      summary: 'Retrieves a specific benefit by using a unique benefit ID',
      successDescription: 'search results matching criteria',
    })
    .input(z.object({ id: z.uuid() }))
    .output(BenefitObjectSchema),
  getDeductions: oc
    .route({
      method: 'GET',
      path: '/Deductions',
      tags: ['PayrollUk'],
      summary: 'Retrieves deductions',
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
      tags: ['PayrollUk'],
      summary: 'Creates a new deduction',
      successDescription: 'search results matching criteria',
    })
    .input(DeductionSchema)
    .output(DeductionObjectSchema),
  getDeductionsDeductionId: oc
    .route({
      method: 'GET',
      path: '/Deductions/{deductionId}',
      tags: ['PayrollUk'],
      summary: 'Retrieves a specific deduction by using a unique deduction ID',
      successDescription: 'search results matching criteria',
    })
    .input(z.object({ deductionId: z.uuid() }))
    .output(DeductionObjectSchema),
  getEarningsOrders: oc
    .route({
      method: 'GET',
      path: '/EarningsOrders',
      tags: ['PayrollUk'],
      summary: 'Retrieves earnings orders',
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
    .output(EarningsOrdersSchema),
  getEarningsOrdersId: oc
    .route({
      method: 'GET',
      path: '/EarningsOrders/{id}',
      tags: ['PayrollUk'],
      summary: 'Retrieves a specific earnings orders by using a unique earnings orders id',
      successDescription: 'search results matching criteria',
    })
    .input(z.object({ id: z.uuid() }))
    .output(EarningsOrderObjectSchema),
  getEarningsRates: oc
    .route({
      method: 'GET',
      path: '/EarningsRates',
      tags: ['PayrollUk'],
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
      tags: ['PayrollUk'],
      summary: 'Creates a new earnings rate',
      successDescription: 'search results matching criteria',
    })
    .input(EarningsRateSchema)
    .output(EarningsRateObjectSchema),
  getEarningsRatesEarningsRateID: oc
    .route({
      method: 'GET',
      path: '/EarningsRates/{EarningsRateID}',
      tags: ['PayrollUk'],
      summary: 'Retrieves a specific earnings rates by using a unique earnings rate id',
      successDescription: 'search results matching criteria',
    })
    .input(z.object({ EarningsRateID: z.uuid() }))
    .output(EarningsRateObjectSchema),
  getLeaveTypes: oc
    .route({
      method: 'GET',
      path: '/LeaveTypes',
      tags: ['PayrollUk'],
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
      tags: ['PayrollUk'],
      summary: 'Creates a new leave type',
      successDescription: 'search results matching criteria',
    })
    .input(LeaveTypeSchema)
    .output(LeaveTypeObjectSchema),
  getLeaveTypesLeaveTypeID: oc
    .route({
      method: 'GET',
      path: '/LeaveTypes/{LeaveTypeID}',
      tags: ['PayrollUk'],
      summary: 'Retrieves a specific leave type by using a unique leave type ID',
      successDescription: 'search results matching criteria',
    })
    .input(z.object({ LeaveTypeID: z.uuid() }))
    .output(LeaveTypeObjectSchema),
  getReimbursements: oc
    .route({
      method: 'GET',
      path: '/Reimbursements',
      tags: ['PayrollUk'],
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
      tags: ['PayrollUk'],
      summary: 'Creates a new reimbursement',
      successDescription: 'search results matching criteria',
    })
    .input(ReimbursementSchema)
    .output(ReimbursementObjectSchema),
  getReimbursementsReimbursementID: oc
    .route({
      method: 'GET',
      path: '/Reimbursements/{ReimbursementID}',
      tags: ['PayrollUk'],
      summary: 'Retrieves a specific reimbursement by using a unique reimbursement id',
      successDescription: 'search results matching criteria',
    })
    .input(z.object({ ReimbursementID: z.uuid() }))
    .output(ReimbursementObjectSchema),
  getTimesheets: oc
    .route({
      method: 'GET',
      path: '/Timesheets',
      tags: ['PayrollUk'],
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
      tags: ['PayrollUk'],
      summary: 'Creates a new timesheet',
      successDescription: 'search results matching criteria',
    })
    .input(TimesheetSchema)
    .output(TimesheetObjectSchema),
  getTimesheetsTimesheetID: oc
    .route({
      method: 'GET',
      path: '/Timesheets/{TimesheetID}',
      tags: ['PayrollUk'],
      summary: 'Retrieve a specific timesheet by using a unique timesheet ID',
      successDescription: 'search results matching criteria',
    })
    .input(z.object({ TimesheetID: z.uuid() }))
    .output(TimesheetObjectSchema),
  deleteTimesheetsTimesheetID: oc
    .route({
      method: 'DELETE',
      path: '/Timesheets/{TimesheetID}',
      tags: ['PayrollUk'],
      summary: 'Deletes a specific timesheet',
      successDescription: 'search results matching criteria',
    })
    .input(z.object({ TimesheetID: z.uuid() }))
    .output(TimesheetLineSchema),
  postTimesheetsTimesheetIDLines: oc
    .route({
      method: 'POST',
      path: '/Timesheets/{TimesheetID}/Lines',
      tags: ['PayrollUk'],
      summary: 'Creates a new timesheet line for a specific timesheet using a unique timesheet ID',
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
      tags: ['PayrollUk'],
      summary: 'Approves a specific timesheet',
      successDescription: 'search results matching criteria',
    })
    .input(z.object({ TimesheetID: z.uuid() }))
    .output(TimesheetObjectSchema),
  postTimesheetsTimesheetIDRevertToDraft: oc
    .route({
      method: 'POST',
      path: '/Timesheets/{TimesheetID}/RevertToDraft',
      tags: ['PayrollUk'],
      summary: 'Reverts a specific timesheet to draft',
      successDescription: 'search results matching criteria',
    })
    .input(z.object({ TimesheetID: z.uuid() }))
    .output(TimesheetObjectSchema),
  putTimesheetsTimesheetIDLinesTimesheetLineID: oc
    .route({
      method: 'PUT',
      path: '/Timesheets/{TimesheetID}/Lines/{TimesheetLineID}',
      tags: ['PayrollUk'],
      summary: 'Updates a specific timesheet line for a specific timesheet',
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
      tags: ['PayrollUk'],
      summary: 'Deletes a specific timesheet line',
      successDescription: 'search results matching criteria',
    })
    .input(z.object({ TimesheetID: z.uuid(), TimesheetLineID: z.uuid() }))
    .output(TimesheetLineSchema),
  getPayRunCalendars: oc
    .route({
      method: 'GET',
      path: '/PayRunCalendars',
      tags: ['PayrollUk'],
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
      tags: ['PayrollUk'],
      summary: 'Creates a new payrun calendar',
      successDescription: 'search results matching criteria',
    })
    .input(PayRunCalendarSchema)
    .output(PayRunCalendarObjectSchema),
  getPayRunCalendarsPayRunCalendarID: oc
    .route({
      method: 'GET',
      path: '/PayRunCalendars/{PayRunCalendarID}',
      tags: ['PayrollUk'],
      summary: 'Retrieves a specific payrun calendar by using a unique payrun calendar ID',
      successDescription: 'search results matching criteria',
    })
    .input(z.object({ PayRunCalendarID: z.uuid() }))
    .output(PayRunCalendarObjectSchema),
  getEmployeesEmployeeIDSalaryAndWages: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/SalaryAndWages',
      tags: ['PayrollUk'],
      summary: "Retrieves a specific employee's salary and wages by using a unique employee ID",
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
      tags: ['PayrollUk'],
      summary: 'Creates a salary and wage record for a specific employee',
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
          })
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
      }),
    )
    .output(SalaryAndWageObjectSchema),
  getEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesID: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/SalaryAndWages/{SalaryAndWagesID}',
      tags: ['PayrollUk'],
      summary:
        'Retrieves a specific salary and wages record for a specific employee using a unique salary and wage id',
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
      tags: ['PayrollUk'],
      summary: 'Updates salary and wages record for a specific employee',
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
          })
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
      }),
    )
    .output(SalaryAndWageObjectSchema),
  deleteEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesID: oc
    .route({
      method: 'DELETE',
      path: '/Employees/{EmployeeID}/SalaryAndWages/{SalaryAndWagesID}',
      tags: ['PayrollUk'],
      summary: 'Deletes a salary and wages record for a specific employee',
      successDescription: 'deletion successful',
    })
    .input(
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        SalaryAndWagesID: z.uuid().meta({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
      }),
    ),
  getPayRuns: oc
    .route({
      method: 'GET',
      path: '/PayRuns',
      tags: ['PayrollUk'],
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
  getPayRunsPayRunID: oc
    .route({
      method: 'GET',
      path: '/PayRuns/{PayRunID}',
      tags: ['PayrollUk'],
      summary: 'Retrieves a specific pay run by using a unique pay run ID',
      successDescription: 'search results matching criteria',
    })
    .input(z.object({ PayRunID: z.uuid() }))
    .output(PayRunObjectSchema),
  getPayslips: oc
    .route({
      method: 'GET',
      path: '/Payslips',
      tags: ['PayrollUk'],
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
    .output(PayslipsSchema),
  getPayslipsPayslipID: oc
    .route({
      method: 'GET',
      path: '/Payslips/{PayslipID}',
      tags: ['PayrollUk'],
      summary: 'Retrieves a specific payslip by using a unique payslip ID',
      successDescription: 'search results matching criteria',
    })
    .input(z.object({ PayslipID: z.uuid() }))
    .output(PayslipObjectSchema),
  getSettings: oc
    .route({
      method: 'GET',
      path: '/Settings',
      tags: ['PayrollUk'],
      summary: 'Retrieves payroll settings',
      successDescription: 'search results matching criteria',
    })
    .output(SettingsSchema),
  getSettingsTrackingCategories: oc
    .route({
      method: 'GET',
      path: '/Settings/trackingCategories',
      tags: ['PayrollUk'],
      summary: 'Retrieves tracking categories',
      successDescription: 'search results matching criteria',
    })
    .output(TrackingCategoriesSchema),
}
