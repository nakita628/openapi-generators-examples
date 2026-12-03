import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .input(type({ EmployeeID: type('string.uuid') }))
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
    .output(EmploymentObjectSchema),
  getEmployeesEmployeeIDTax: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/Tax',
      tags: ['PayrollUk'],
      summary: 'Retrieves tax records for a specific employee using a unique employee ID',
      successDescription: 'search results matching criteria',
    })
    .input(type({ EmployeeID: type('string.uuid') }))
    .output(EmployeeTaxObjectSchema),
  getEmployeesEmployeeIDUkopeningbalances: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/ukopeningbalances',
      tags: ['PayrollUk'],
      summary: "Retrieves a specific employee's openingbalances using a unique employee ID",
      successDescription: 'search results matching criteria',
    })
    .input(type({ EmployeeID: type('string.uuid') }))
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
    .output(EmployeeOpeningBalancesObjectSchema),
  getEmployeesEmployeeIDLeave: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/Leave',
      tags: ['PayrollUk'],
      summary: "Retrieves a specific employee's leave records using a unique employee ID",
      successDescription: 'search results matching criteria',
    })
    .input(type({ EmployeeID: type('string.uuid') }))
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
  getEmployeesEmployeeIDLeaveLeaveID: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/Leave/{LeaveID}',
      tags: ['PayrollUk'],
      summary: "Retrieves a specific employee's leave record using a unique employee ID",
      successDescription: 'search results matching criteria',
    })
    .input(type({ EmployeeID: type('string.uuid'), LeaveID: type('string.uuid') }))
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
      tags: ['PayrollUk'],
      summary: "Deletes a specific employee's leave record",
      successDescription: 'successful response',
    })
    .input(type({ EmployeeID: type('string.uuid'), LeaveID: type('string.uuid') }))
    .output(EmployeeLeaveObjectSchema),
  getEmployeesEmployeeIDLeaveBalances: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/LeaveBalances',
      tags: ['PayrollUk'],
      summary: "Retrieves a specific employee's leave balances using a unique employee ID",
      successDescription: 'search results matching criteria',
    })
    .input(type({ EmployeeID: type('string.uuid') }))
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
      type({
        EmployeeID: type('string.uuid'),
        'LeaveType?': type('string'),
        'AsOfDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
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
      type({
        EmployeeID: type('string.uuid'),
        'activeOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    .input(type({ StatutorySickLeaveID: type('string.uuid') }))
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
  getEmployeesEmployeeIDLeaveTypes: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/LeaveTypes',
      tags: ['PayrollUk'],
      summary: "Retrieves a specific employee's leave types using a unique employee ID",
      successDescription: 'search results matching criteria',
    })
    .input(type({ EmployeeID: type('string.uuid') }))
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
    .output(EmployeeLeaveTypeObjectSchema),
  getEmployeesEmployeeIDPaymentMethods: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}/PaymentMethods',
      tags: ['PayrollUk'],
      summary: "Retrieves a specific employee's payment method using a unique employee ID",
      successDescription: 'search results matching criteria',
    })
    .input(type({ EmployeeID: type('string.uuid') }))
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
      type({
        EmployeeID: type('string.uuid'),
        paymentMethod: type("'Cheque' | 'Electronically' | 'Manual'").describe(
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
      tags: ['PayrollUk'],
      summary: 'Retrieves a specific employee pay templates using a unique employee ID',
      successDescription: 'search results matching criteria',
    })
    .input(type({ EmployeeID: type('string.uuid') }))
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
      path: '/Employees/{EmployeeID}/PayTemplates/earnings/{PayTemplateEarningID}',
      tags: ['PayrollUk'],
      summary: "Deletes a specific employee's earnings template record",
      successDescription: 'deletion successful',
    })
    .input(type({ EmployeeID: type('string.uuid'), PayTemplateEarningID: type('string.uuid') })),
  postEmployeesEmployeeIDPaytemplateearnings: oc
    .route({
      method: 'POST',
      path: '/Employees/{EmployeeID}/paytemplateearnings',
      tags: ['PayrollUk'],
      summary:
        'Creates multiple earnings template records for a specific employee using a unique employee ID',
      successDescription: 'search results matching criteria',
    })
    .input(type({ EmployeeID: type('string.uuid') }))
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    .input(type({ id: type('string.uuid') }))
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
    .input(type({ deductionId: type('string.uuid') }))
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    .input(type({ id: type('string.uuid') }))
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
    .input(type({ EarningsRateID: type('string.uuid') }))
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
    .input(type({ LeaveTypeID: type('string.uuid') }))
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
    .input(type({ ReimbursementID: type('string.uuid') }))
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
    .input(type({ TimesheetID: type('string.uuid') }))
    .output(TimesheetObjectSchema),
  deleteTimesheetsTimesheetID: oc
    .route({
      method: 'DELETE',
      path: '/Timesheets/{TimesheetID}',
      tags: ['PayrollUk'],
      summary: 'Deletes a specific timesheet',
      successDescription: 'search results matching criteria',
    })
    .input(type({ TimesheetID: type('string.uuid') }))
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
      tags: ['PayrollUk'],
      summary: 'Approves a specific timesheet',
      successDescription: 'search results matching criteria',
    })
    .input(type({ TimesheetID: type('string.uuid') }))
    .output(TimesheetObjectSchema),
  postTimesheetsTimesheetIDRevertToDraft: oc
    .route({
      method: 'POST',
      path: '/Timesheets/{TimesheetID}/RevertToDraft',
      tags: ['PayrollUk'],
      summary: 'Reverts a specific timesheet to draft',
      successDescription: 'search results matching criteria',
    })
    .input(type({ TimesheetID: type('string.uuid') }))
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
      tags: ['PayrollUk'],
      summary: 'Deletes a specific timesheet line',
      successDescription: 'search results matching criteria',
    })
    .input(type({ TimesheetID: type('string.uuid'), TimesheetLineID: type('string.uuid') }))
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
    .input(type({ PayRunCalendarID: type('string.uuid') }))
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
    .input(type({ EmployeeID: type('string.uuid'), SalaryAndWagesID: type('string.uuid') }))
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
    .output(SalaryAndWageObjectSchema),
  deleteEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesID: oc
    .route({
      method: 'DELETE',
      path: '/Employees/{EmployeeID}/SalaryAndWages/{SalaryAndWagesID}',
      tags: ['PayrollUk'],
      summary: 'Deletes a salary and wages record for a specific employee',
      successDescription: 'deletion successful',
    })
    .input(type({ EmployeeID: type('string.uuid'), SalaryAndWagesID: type('string.uuid') })),
  getPayRuns: oc
    .route({
      method: 'GET',
      path: '/PayRuns',
      tags: ['PayrollUk'],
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
  getPayRunsPayRunID: oc
    .route({
      method: 'GET',
      path: '/PayRuns/{PayRunID}',
      tags: ['PayrollUk'],
      summary: 'Retrieves a specific pay run by using a unique pay run ID',
      successDescription: 'search results matching criteria',
    })
    .input(type({ PayRunID: type('string.uuid') }))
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        PayRunID: type('string.uuid'),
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
    .input(type({ PayslipID: type('string.uuid') }))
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
