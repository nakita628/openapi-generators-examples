import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AddressSchema,
  BankAccountSchema,
  ContractsSchema,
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
  EmployeeTaxObjectSchema,
  EmployeesSchema,
  EmploymentObjectSchema,
  LeavePeriodSchema,
  LeavePeriodsSchema,
  NICategoryLetterSchema,
  NICategorySchema,
  PaymentMethodObjectSchema,
  SalaryAndWageObjectSchema,
  SalaryAndWagesSchema,
} from '../components'

export const getEmployees = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(EmployeesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmployees = os
  .route({
    method: 'POST',
    path: '/Employees',
    tags: ['PayrollUk'],
    summary: 'Creates employees',
    successDescription: 'search results matching criteria',
  })
  .input(EmployeeSchema)
  .output(EmployeeObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployeesEmployeeID = os
  .route({
    method: 'GET',
    path: '/Employees/{EmployeeID}',
    tags: ['PayrollUk'],
    summary: 'Retrieves specific employees by using a unique employee ID',
    successDescription: 'search results matching criteria',
  })
  .input(
    z.object({ EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
  )
  .output(EmployeeObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEmployeesEmployeeID = os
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
        .meta({ description: 'The email address for the employee', examples: ['developer@me.com'] })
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
        .meta({ description: 'National insurance number of the employee', examples: ['AB123456C'] })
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
  .output(EmployeeObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmployeesEmployeeIDEmployment = os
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
      niCategories: z.array(NICategorySchema).meta({ description: "The employee's NI categories" }),
      contracts: z
        .array(ContractsSchema)
        .meta({ description: "The employee's contracts" })
        .exactOptional(),
    }),
  )
  .output(EmploymentObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployeesEmployeeIDTax = os
  .route({
    method: 'GET',
    path: '/Employees/{EmployeeID}/Tax',
    tags: ['PayrollUk'],
    summary: 'Retrieves tax records for a specific employee using a unique employee ID',
    successDescription: 'search results matching criteria',
  })
  .input(
    z.object({ EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
  )
  .output(EmployeeTaxObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployeesEmployeeIDUkopeningbalances = os
  .route({
    method: 'GET',
    path: '/Employees/{EmployeeID}/ukopeningbalances',
    tags: ['PayrollUk'],
    summary: "Retrieves a specific employee's openingbalances using a unique employee ID",
    successDescription: 'search results matching criteria',
  })
  .input(
    z.object({ EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
  )
  .output(EmployeeOpeningBalancesObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmployeesEmployeeIDUkopeningbalances = os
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
  .output(EmployeeOpeningBalancesObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEmployeesEmployeeIDUkopeningbalances = os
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
  .output(EmployeeOpeningBalancesObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployeesEmployeeIDLeave = os
  .route({
    method: 'GET',
    path: '/Employees/{EmployeeID}/Leave',
    tags: ['PayrollUk'],
    summary: "Retrieves a specific employee's leave records using a unique employee ID",
    successDescription: 'search results matching criteria',
  })
  .input(
    z.object({ EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
  )
  .output(EmployeeLeavesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmployeesEmployeeIDLeave = os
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
      leaveID: z.uuid().meta({ description: 'The Xero identifier for LeaveType' }).exactOptional(),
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
  .output(EmployeeLeaveObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployeesEmployeeIDLeaveLeaveID = os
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
  .output(EmployeeLeaveObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEmployeesEmployeeIDLeaveLeaveID = os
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
      leaveID: z.uuid().meta({ description: 'The Xero identifier for LeaveType' }).exactOptional(),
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
  .output(EmployeeLeaveObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEmployeesEmployeeIDLeaveLeaveID = os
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
  .output(EmployeeLeaveObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployeesEmployeeIDLeaveBalances = os
  .route({
    method: 'GET',
    path: '/Employees/{EmployeeID}/LeaveBalances',
    tags: ['PayrollUk'],
    summary: "Retrieves a specific employee's leave balances using a unique employee ID",
    successDescription: 'search results matching criteria',
  })
  .input(
    z.object({ EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
  )
  .output(EmployeeLeaveBalancesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployeesEmployeeIDStatutoryLeaveBalance = os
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
  .output(EmployeeStatutoryLeaveBalanceObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployeesEmployeeIDLeavePeriods = os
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
  .output(LeavePeriodsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployeesEmployeeIDLeaveTypes = os
  .route({
    method: 'GET',
    path: '/Employees/{EmployeeID}/LeaveTypes',
    tags: ['PayrollUk'],
    summary: "Retrieves a specific employee's leave types using a unique employee ID",
    successDescription: 'search results matching criteria',
  })
  .input(
    z.object({ EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
  )
  .output(EmployeeLeaveTypesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmployeesEmployeeIDLeaveTypes = os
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
  .output(EmployeeLeaveTypeObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployeesEmployeeIDPaymentMethods = os
  .route({
    method: 'GET',
    path: '/Employees/{EmployeeID}/PaymentMethods',
    tags: ['PayrollUk'],
    summary: "Retrieves a specific employee's payment method using a unique employee ID",
    successDescription: 'search results matching criteria',
  })
  .input(
    z.object({ EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
  )
  .output(PaymentMethodObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmployeesEmployeeIDPaymentMethods = os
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
  .output(PaymentMethodObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployeesEmployeeIDPayTemplates = os
  .route({
    method: 'GET',
    path: '/Employees/{EmployeeID}/PayTemplates',
    tags: ['PayrollUk'],
    summary: 'Retrieves a specific employee pay templates using a unique employee ID',
    successDescription: 'search results matching criteria',
  })
  .input(
    z.object({ EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
  )
  .output(EmployeePayTemplateObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmployeesEmployeeIDPayTemplatesEarnings = os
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
      fixedAmount: z.number().meta({ description: 'The fixed amount per period' }).exactOptional(),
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
  .output(EarningsTemplateObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningID = os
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
      fixedAmount: z.number().meta({ description: 'The fixed amount per period' }).exactOptional(),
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
  .output(EarningsTemplateObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningID = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmployeesEmployeeIDPaytemplateearnings = os
  .route({
    method: 'POST',
    path: '/Employees/{EmployeeID}/paytemplateearnings',
    tags: ['PayrollUk'],
    summary:
      'Creates multiple earnings template records for a specific employee using a unique employee ID',
    successDescription: 'search results matching criteria',
  })
  .input(
    z.object({ EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
  )
  .output(EmployeePayTemplatesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployeesEmployeeIDSalaryAndWages = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(SalaryAndWagesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmployeesEmployeeIDSalaryAndWages = os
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
      earningsRateID: z.uuid().meta({ description: 'Xero unique identifier for an earnings rate' }),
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
        .meta({ description: 'The Number of Units per day for the corresponding salary and wages' })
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
  .output(SalaryAndWageObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesID = os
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
  .output(SalaryAndWagesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesID = os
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
      earningsRateID: z.uuid().meta({ description: 'Xero unique identifier for an earnings rate' }),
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
        .meta({ description: 'The Number of Units per day for the corresponding salary and wages' })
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
  .output(SalaryAndWageObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesID = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
