import { os } from '@orpc/server'
import * as v from 'valibot'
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
    tags: ['PayrollUk'],
    summary: "Updates a specific employee's detail",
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
      title: v.pipe(
        v.string(),
        v.description('Title of the employee'),
        v.metadata({ examples: ['Mrs'] }),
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
      gender: v.pipe(
        v.picklist(['M', 'F']),
        v.description('The employee’s gender'),
        v.metadata({ examples: ['F'] }),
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
      niCategory: v.optional(NICategoryLetterSchema),
      niCategories: v.optional(
        v.pipe(v.array(NICategorySchema), v.description("The employee's NI categories")),
      ),
      nationalInsuranceNumber: v.optional(
        v.pipe(
          v.string(),
          v.description('National insurance number of the employee'),
          v.metadata({ examples: ['AB123456C'] }),
        ),
      ),
      isOffPayrollWorker: v.optional(
        v.pipe(v.boolean(), v.description('Whether the employee is an off payroll worker')),
      ),
      contracts: v.optional(
        v.pipe(v.array(ContractsSchema), v.description("The employee's contracts")),
      ),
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
      startDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Start date of the employment (YYYY-MM-DD)'),
      ),
      employeeNumber: v.pipe(
        v.string(),
        v.description('The employment number of the employee'),
        v.metadata({ examples: [7] }),
      ),
      niCategory: v.optional(NICategoryLetterSchema),
      niCategories: v.pipe(
        v.array(NICategorySchema),
        v.description("The employee's NI categories"),
      ),
      contracts: v.optional(
        v.pipe(v.array(ContractsSchema), v.description("The employee's contracts")),
      ),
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

export const getEmployeesEmployeeIDUkopeningbalances = os
  .route({
    method: 'GET',
    path: '/Employees/{EmployeeID}/ukopeningbalances',
    tags: ['PayrollUk'],
    summary: "Retrieves a specific employee's openingbalances using a unique employee ID",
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

export const postEmployeesEmployeeIDUkopeningbalances = os
  .route({
    method: 'POST',
    path: '/Employees/{EmployeeID}/ukopeningbalances',
    tags: ['PayrollUk'],
    summary: 'Creates an opening balance for a specific employee',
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
      statutoryAdoptionPay: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'The total accumulated statutory adoption pay amount received by the employee for current fiscal year to date',
          ),
        ),
      ),
      statutoryMaternityPay: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'The total accumulated statutory maternity pay amount received by the employee for current fiscal year to date',
          ),
        ),
      ),
      statutoryPaternityPay: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'The total accumulated statutory paternity pay amount received by the employee for current fiscal year to date',
          ),
        ),
      ),
      statutorySharedParentalPay: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'The total accumulated statutory shared parental pay amount received by the employee for current fiscal year to date',
          ),
        ),
      ),
      statutorySickPay: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'The total accumulated statutory sick pay amount received by the employee for current fiscal year to date',
          ),
        ),
      ),
      priorEmployeeNumber: v.optional(
        v.pipe(
          v.number(),
          v.description("The unique employee number issued by the employee's former employer"),
        ),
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
      statutoryAdoptionPay: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'The total accumulated statutory adoption pay amount received by the employee for current fiscal year to date',
          ),
        ),
      ),
      statutoryMaternityPay: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'The total accumulated statutory maternity pay amount received by the employee for current fiscal year to date',
          ),
        ),
      ),
      statutoryPaternityPay: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'The total accumulated statutory paternity pay amount received by the employee for current fiscal year to date',
          ),
        ),
      ),
      statutorySharedParentalPay: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'The total accumulated statutory shared parental pay amount received by the employee for current fiscal year to date',
          ),
        ),
      ),
      statutorySickPay: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'The total accumulated statutory sick pay amount received by the employee for current fiscal year to date',
          ),
        ),
      ),
      priorEmployeeNumber: v.optional(
        v.pipe(
          v.number(),
          v.description("The unique employee number issued by the employee's former employer"),
        ),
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
    tags: ['PayrollUk'],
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

export const getEmployeesEmployeeIDLeaveLeaveID = os
  .route({
    method: 'GET',
    path: '/Employees/{EmployeeID}/Leave/{LeaveID}',
    tags: ['PayrollUk'],
    summary: "Retrieves a specific employee's leave record using a unique employee ID",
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

export const putEmployeesEmployeeIDLeaveLeaveID = os
  .route({
    method: 'PUT',
    path: '/Employees/{EmployeeID}/Leave/{LeaveID}',
    tags: ['PayrollUk'],
    summary: "Updates a specific employee's leave records",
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
    tags: ['PayrollUk'],
    summary: "Deletes a specific employee's leave record",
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
    tags: ['PayrollUk'],
    summary: "Retrieves a specific employee's leave balances using a unique employee ID",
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

export const getEmployeesEmployeeIDStatutoryLeaveBalance = os
  .route({
    method: 'GET',
    path: '/Employees/{EmployeeID}/StatutoryLeaveBalance',
    tags: ['PayrollUk'],
    summary: "Retrieves a specific employee's leave balances using a unique employee ID",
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
      LeaveType: v.optional(v.string()),
      AsOfDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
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
    v.object({
      EmployeeID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['00000000-0000-0000-0000-000000000000'] }),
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

export const getEmployeesEmployeeIDLeaveTypes = os
  .route({
    method: 'GET',
    path: '/Employees/{EmployeeID}/LeaveTypes',
    tags: ['PayrollUk'],
    summary: "Retrieves a specific employee's leave types using a unique employee ID",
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
    tags: ['PayrollUk'],
    summary: 'Creates employee leave type records',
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
      leaveTypeID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The Xero identifier for leave type'),
      ),
      scheduleOfAccrual: v.pipe(
        v.picklist([
          'BeginningOfCalendarYear',
          'OnAnniversaryDate',
          'EachPayPeriod',
          'OnHourWorked',
        ]),
        v.description('The schedule of accrual'),
      ),
      hoursAccruedAnnually: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'The number of hours accrued for the leave annually. This is 0 when the scheduleOfAccrual chosen is "OnHourWorked"',
          ),
        ),
      ),
      maximumToAccrue: v.optional(
        v.pipe(
          v.number(),
          v.description('The maximum number of hours that can be accrued for the leave'),
        ),
      ),
      openingBalance: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'The initial number of hours assigned when the leave was added to the employee',
          ),
        ),
      ),
      rateAccruedHourly: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'The number of hours added to the leave balance for every hour worked by the employee. This is normally 0, unless the scheduleOfAccrual chosen is "OnHourWorked"',
          ),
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
          v.description(
            'The date when an employee becomes entitled to their accrual. Only applicable when scheduleOfAccrual is "OnAnniversaryDate"',
          ),
          v.metadata({ examples: ['2024-04-01'] }),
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
    tags: ['PayrollUk'],
    summary: "Retrieves a specific employee's payment method using a unique employee ID",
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
    tags: ['PayrollUk'],
    summary: 'Creates an employee payment method',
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
      paymentMethod: v.pipe(
        v.picklist(['Cheque', 'Electronically', 'Manual']),
        v.description('The payment method code'),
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
    tags: ['PayrollUk'],
    summary: 'Retrieves a specific employee pay templates using a unique employee ID',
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
    path: '/Employees/{EmployeeID}/PayTemplates/earnings/{PayTemplateEarningID}',
    tags: ['PayrollUk'],
    summary: "Updates a specific employee's earnings template records",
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
    path: '/Employees/{EmployeeID}/PayTemplates/earnings/{PayTemplateEarningID}',
    tags: ['PayrollUk'],
    summary: "Deletes a specific employee's earnings template record",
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

export const getEmployeesEmployeeIDSalaryAndWages = os
  .route({
    method: 'GET',
    path: '/Employees/{EmployeeID}/SalaryAndWages',
    tags: ['PayrollUk'],
    summary: "Retrieves a specific employee's salary and wages by using a unique employee ID",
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
    tags: ['PayrollUk'],
    summary: 'Creates a salary and wage record for a specific employee',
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
      numberOfUnitsPerDay: v.optional(
        v.pipe(
          v.number(),
          v.description('The Number of Units per day for the corresponding salary and wages'),
        ),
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
    tags: ['PayrollUk'],
    summary: 'Updates salary and wages record for a specific employee',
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
      numberOfUnitsPerDay: v.optional(
        v.pipe(
          v.number(),
          v.description('The Number of Units per day for the corresponding salary and wages'),
        ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
