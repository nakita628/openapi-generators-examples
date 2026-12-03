import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ EmployeeID: type('string.uuid') }))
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
    type({
      EmployeeID: type('string.uuid'),
      'employeeID?': type('string.uuid').describe('Xero unique identifier for the employee'),
      title: type('string').describe('Title of the employee'),
      firstName: type('string').describe('First name of employee'),
      lastName: type('string').describe('Last name of employee'),
      dateOfBirth: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Date of birth of the employee (YYYY-MM-DD)'),
      address: AddressSchema,
      'email?': type('string').describe('The email address for the employee'),
      gender: type("'M' | 'F'").describe('The employee’s gender'),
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
      'niCategory?': NICategoryLetterSchema,
      'niCategories?': type(NICategorySchema).array().describe("The employee's NI categories"),
      'nationalInsuranceNumber?': type('string').describe(
        'National insurance number of the employee',
      ),
      'isOffPayrollWorker?': type('boolean').describe(
        'Whether the employee is an off payroll worker',
      ),
      'contracts?': type(ContractsSchema).array().describe("The employee's contracts"),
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
    type({
      EmployeeID: type('string.uuid'),
      payrollCalendarID: type('string.uuid').describe(
        'Xero unique identifier for the payroll calendar of the employee',
      ),
      startDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Start date of the employment (YYYY-MM-DD)'),
      employeeNumber: type('string').describe('The employment number of the employee'),
      'niCategory?': NICategoryLetterSchema,
      niCategories: type(NICategorySchema).array().describe("The employee's NI categories"),
      'contracts?': type(ContractsSchema).array().describe("The employee's contracts"),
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
  .input(type({ EmployeeID: type('string.uuid') }))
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
  .input(type({ EmployeeID: type('string.uuid') }))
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
    type({
      EmployeeID: type('string.uuid'),
      'statutoryAdoptionPay?': type('number').describe(
        'The total accumulated statutory adoption pay amount received by the employee for current fiscal year to date',
      ),
      'statutoryMaternityPay?': type('number').describe(
        'The total accumulated statutory maternity pay amount received by the employee for current fiscal year to date',
      ),
      'statutoryPaternityPay?': type('number').describe(
        'The total accumulated statutory paternity pay amount received by the employee for current fiscal year to date',
      ),
      'statutorySharedParentalPay?': type('number').describe(
        'The total accumulated statutory shared parental pay amount received by the employee for current fiscal year to date',
      ),
      'statutorySickPay?': type('number').describe(
        'The total accumulated statutory sick pay amount received by the employee for current fiscal year to date',
      ),
      'priorEmployeeNumber?': type('number').describe(
        "The unique employee number issued by the employee's former employer",
      ),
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
    type({
      EmployeeID: type('string.uuid'),
      'statutoryAdoptionPay?': type('number').describe(
        'The total accumulated statutory adoption pay amount received by the employee for current fiscal year to date',
      ),
      'statutoryMaternityPay?': type('number').describe(
        'The total accumulated statutory maternity pay amount received by the employee for current fiscal year to date',
      ),
      'statutoryPaternityPay?': type('number').describe(
        'The total accumulated statutory paternity pay amount received by the employee for current fiscal year to date',
      ),
      'statutorySharedParentalPay?': type('number').describe(
        'The total accumulated statutory shared parental pay amount received by the employee for current fiscal year to date',
      ),
      'statutorySickPay?': type('number').describe(
        'The total accumulated statutory sick pay amount received by the employee for current fiscal year to date',
      ),
      'priorEmployeeNumber?': type('number').describe(
        "The unique employee number issued by the employee's former employer",
      ),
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
  .input(type({ EmployeeID: type('string.uuid') }))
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

export const getEmployeesEmployeeIDLeaveLeaveID = os
  .route({
    method: 'GET',
    path: '/Employees/{EmployeeID}/Leave/{LeaveID}',
    tags: ['PayrollUk'],
    summary: "Retrieves a specific employee's leave record using a unique employee ID",
    successDescription: 'search results matching criteria',
  })
  .input(type({ EmployeeID: type('string.uuid'), LeaveID: type('string.uuid') }))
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
    tags: ['PayrollUk'],
    summary: "Deletes a specific employee's leave record",
    successDescription: 'successful response',
  })
  .input(type({ EmployeeID: type('string.uuid'), LeaveID: type('string.uuid') }))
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
  .input(type({ EmployeeID: type('string.uuid') }))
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
    type({
      EmployeeID: type('string.uuid'),
      'LeaveType?': type('string'),
      'AsOfDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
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

export const getEmployeesEmployeeIDLeaveTypes = os
  .route({
    method: 'GET',
    path: '/Employees/{EmployeeID}/LeaveTypes',
    tags: ['PayrollUk'],
    summary: "Retrieves a specific employee's leave types using a unique employee ID",
    successDescription: 'search results matching criteria',
  })
  .input(type({ EmployeeID: type('string.uuid') }))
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
    type({
      EmployeeID: type('string.uuid'),
      leaveTypeID: type('string.uuid').describe('The Xero identifier for leave type'),
      scheduleOfAccrual: type(
        "'BeginningOfCalendarYear' | 'OnAnniversaryDate' | 'EachPayPeriod' | 'OnHourWorked'",
      ).describe('The schedule of accrual'),
      'hoursAccruedAnnually?': type('number').describe(
        'The number of hours accrued for the leave annually. This is 0 when the scheduleOfAccrual chosen is "OnHourWorked"',
      ),
      'maximumToAccrue?': type('number').describe(
        'The maximum number of hours that can be accrued for the leave',
      ),
      'openingBalance?': type('number').describe(
        'The initial number of hours assigned when the leave was added to the employee',
      ),
      'rateAccruedHourly?': type('number').describe(
        'The number of hours added to the leave balance for every hour worked by the employee. This is normally 0, unless the scheduleOfAccrual chosen is "OnHourWorked"',
      ),
      'scheduleOfAccrualDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe(
        'The date when an employee becomes entitled to their accrual. Only applicable when scheduleOfAccrual is "OnAnniversaryDate"',
      ),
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
  .input(type({ EmployeeID: type('string.uuid') }))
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
    type({
      EmployeeID: type('string.uuid'),
      paymentMethod: type("'Cheque' | 'Electronically' | 'Manual'").describe(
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
    tags: ['PayrollUk'],
    summary: 'Retrieves a specific employee pay templates using a unique employee ID',
    successDescription: 'search results matching criteria',
  })
  .input(type({ EmployeeID: type('string.uuid') }))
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
    path: '/Employees/{EmployeeID}/PayTemplates/earnings/{PayTemplateEarningID}',
    tags: ['PayrollUk'],
    summary: "Updates a specific employee's earnings template records",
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
    path: '/Employees/{EmployeeID}/PayTemplates/earnings/{PayTemplateEarningID}',
    tags: ['PayrollUk'],
    summary: "Deletes a specific employee's earnings template record",
    successDescription: 'deletion successful',
  })
  .input(type({ EmployeeID: type('string.uuid'), PayTemplateEarningID: type('string.uuid') }))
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
  .input(type({ EmployeeID: type('string.uuid') }))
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
    tags: ['PayrollUk'],
    summary: 'Creates a salary and wage record for a specific employee',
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
      'numberOfUnitsPerDay?': type('number').describe(
        'The Number of Units per day for the corresponding salary and wages',
      ),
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
  .input(type({ EmployeeID: type('string.uuid'), SalaryAndWagesID: type('string.uuid') }))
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
      'numberOfUnitsPerDay?': type('number').describe(
        'The Number of Units per day for the corresponding salary and wages',
      ),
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
  .input(type({ EmployeeID: type('string.uuid'), SalaryAndWagesID: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
