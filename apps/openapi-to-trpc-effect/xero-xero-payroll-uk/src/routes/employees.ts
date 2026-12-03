import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AddressSchema,
  BankAccountSchema,
  ContractsSchema,
  EarningsTemplateObjectSchema,
  EarningsTemplatesSchema,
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

const t = initTRPC.create()

export const EmployeesRouter = t.router({
  getEmployees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployees: t.procedure
    .input(Schema.toStandardSchemaV1(EmployeeSchema))
    .output(Schema.toStandardSchemaV1(EmployeeObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployeesEmployeeID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployeesEmployeeID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          employeeID: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Xero unique identifier for the employee',
              jsonSchemaExamples: ['d90457c4-f1be-4f2e-b4e3-f766390a7e30'],
            }),
          ),
          title: Schema.String.annotate({
            description: 'Title of the employee',
            jsonSchemaExamples: ['Mrs'],
          }),
          firstName: Schema.String.annotate({
            description: 'First name of employee',
            jsonSchemaExamples: ['Karen'],
          }),
          lastName: Schema.String.annotate({
            description: 'Last name of employee',
            jsonSchemaExamples: ['Jones'],
          }),
          dateOfBirth: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({
            description: 'Date of birth of the employee (YYYY-MM-DD)',
            jsonSchemaExamples: ['2019-01-02'],
          }),
          address: AddressSchema,
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The email address for the employee',
              jsonSchemaExamples: ['developer@me.com'],
            }),
          ),
          gender: Schema.Literals(['M', 'F']).annotate({
            description: 'The employee’s gender',
            jsonSchemaExamples: ['F'],
          }),
          phoneNumber: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Employee phone number',
              jsonSchemaExamples: ['415-555-1212'],
            }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'Employment start date of the employee at the time it was requested',
              jsonSchemaExamples: ['2020-01-19'],
            }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'Employment end date of the employee at the time it was requested',
              jsonSchemaExamples: ['2020-01-19'],
            }),
          ),
          payrollCalendarID: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Xero unique identifier for the payroll calendar of the employee',
            }),
          ),
          updatedDateUTC: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'UTC timestamp of last update to the employee' }),
          ),
          createdDateUTC: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'UTC timestamp when the employee was created in Xero' }),
          ),
          niCategory: Schema.optionalKey(
            NICategoryLetterSchema.annotate({ jsonSchemaDeprecated: true }),
          ),
          niCategories: Schema.optionalKey(
            Schema.Array(NICategorySchema).annotate({
              description: "The employee's NI categories",
            }),
          ),
          nationalInsuranceNumber: Schema.optionalKey(
            Schema.String.annotate({
              description: 'National insurance number of the employee',
              jsonSchemaExamples: ['AB123456C'],
            }),
          ),
          isOffPayrollWorker: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the employee is an off payroll worker',
            }),
          ),
          contracts: Schema.optionalKey(
            Schema.Array(ContractsSchema).annotate({ description: "The employee's contracts" }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployeesEmployeeIDEmployment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          payrollCalendarID: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Xero unique identifier for the payroll calendar of the employee',
          }),
          startDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: 'Start date of the employment (YYYY-MM-DD)' }),
          employeeNumber: Schema.String.annotate({
            description: 'The employment number of the employee',
            jsonSchemaExamples: [7],
          }),
          niCategory: Schema.optionalKey(
            NICategoryLetterSchema.annotate({ jsonSchemaDeprecated: true }),
          ),
          niCategories: Schema.Array(NICategorySchema).annotate({
            description: "The employee's NI categories",
          }),
          contracts: Schema.optionalKey(
            Schema.Array(ContractsSchema).annotate({ description: "The employee's contracts" }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmploymentObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployeesEmployeeIDTax: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeTaxObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployeesEmployeeIDUkopeningbalances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeOpeningBalancesObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployeesEmployeeIDUkopeningbalances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          statutoryAdoptionPay: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The total accumulated statutory adoption pay amount received by the employee for current fiscal year to date',
            }),
          ),
          statutoryMaternityPay: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The total accumulated statutory maternity pay amount received by the employee for current fiscal year to date',
            }),
          ),
          statutoryPaternityPay: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The total accumulated statutory paternity pay amount received by the employee for current fiscal year to date',
            }),
          ),
          statutorySharedParentalPay: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The total accumulated statutory shared parental pay amount received by the employee for current fiscal year to date',
            }),
          ),
          statutorySickPay: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The total accumulated statutory sick pay amount received by the employee for current fiscal year to date',
            }),
          ),
          priorEmployeeNumber: Schema.optionalKey(
            Schema.Number.annotate({
              description: "The unique employee number issued by the employee's former employer",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeOpeningBalancesObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployeesEmployeeIDUkopeningbalances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          statutoryAdoptionPay: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The total accumulated statutory adoption pay amount received by the employee for current fiscal year to date',
            }),
          ),
          statutoryMaternityPay: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The total accumulated statutory maternity pay amount received by the employee for current fiscal year to date',
            }),
          ),
          statutoryPaternityPay: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The total accumulated statutory paternity pay amount received by the employee for current fiscal year to date',
            }),
          ),
          statutorySharedParentalPay: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The total accumulated statutory shared parental pay amount received by the employee for current fiscal year to date',
            }),
          ),
          statutorySickPay: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The total accumulated statutory sick pay amount received by the employee for current fiscal year to date',
            }),
          ),
          priorEmployeeNumber: Schema.optionalKey(
            Schema.Number.annotate({
              description: "The unique employee number issued by the employee's former employer",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeOpeningBalancesObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployeesEmployeeIDLeave: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeLeavesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployeesEmployeeIDLeave: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          leaveID: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'The Xero identifier for LeaveType',
            }),
          ),
          leaveTypeID: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The Xero identifier for LeaveType',
          }),
          description: Schema.String.annotate({
            description: 'The description of the leave  (max length = 50)',
          }),
          startDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: 'Start date of the leave (YYYY-MM-DD)' }),
          endDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: 'End date of the leave (YYYY-MM-DD)' }),
          periods: Schema.optionalKey(
            Schema.Array(LeavePeriodSchema).annotate({
              description:
                'The leave period information. The StartDate, EndDate and NumberOfUnits needs to be specified when you do not want to calculate NumberOfUnits automatically. Using incorrect period StartDate and EndDate will result in automatic computation of the NumberOfUnits.',
            }),
          ),
          updatedDateUTC: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'UTC timestamp of last update to the leave type note' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeLeaveObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployeesEmployeeIDLeaveLeaveID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          LeaveID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['c4be24e5-e840-4c92-9eaa-2d86cd596314'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeLeaveObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployeesEmployeeIDLeaveLeaveID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          LeaveID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['c4be24e5-e840-4c92-9eaa-2d86cd596314'],
          }),
          leaveID: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'The Xero identifier for LeaveType',
            }),
          ),
          leaveTypeID: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The Xero identifier for LeaveType',
          }),
          description: Schema.String.annotate({
            description: 'The description of the leave  (max length = 50)',
          }),
          startDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: 'Start date of the leave (YYYY-MM-DD)' }),
          endDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: 'End date of the leave (YYYY-MM-DD)' }),
          periods: Schema.optionalKey(
            Schema.Array(LeavePeriodSchema).annotate({
              description:
                'The leave period information. The StartDate, EndDate and NumberOfUnits needs to be specified when you do not want to calculate NumberOfUnits automatically. Using incorrect period StartDate and EndDate will result in automatic computation of the NumberOfUnits.',
            }),
          ),
          updatedDateUTC: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'UTC timestamp of last update to the leave type note' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeLeaveObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployeesEmployeeIDLeaveLeaveID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          LeaveID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['c4be24e5-e840-4c92-9eaa-2d86cd596314'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeLeaveObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployeesEmployeeIDLeaveBalances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeLeaveBalancesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployeesEmployeeIDStatutoryLeaveBalance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          LeaveType: Schema.optionalKey(Schema.String),
          AsOfDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeStatutoryLeaveBalanceObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployeesEmployeeIDLeavePeriods: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['00000000-0000-0000-0000-000000000000'],
          }),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeavePeriodsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployeesEmployeeIDLeaveTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeLeaveTypesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployeesEmployeeIDLeaveTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          leaveTypeID: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The Xero identifier for leave type',
          }),
          scheduleOfAccrual: Schema.Literals([
            'BeginningOfCalendarYear',
            'OnAnniversaryDate',
            'EachPayPeriod',
            'OnHourWorked',
          ]).annotate({ description: 'The schedule of accrual' }),
          hoursAccruedAnnually: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The number of hours accrued for the leave annually. This is 0 when the scheduleOfAccrual chosen is "OnHourWorked"',
            }),
          ),
          maximumToAccrue: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The maximum number of hours that can be accrued for the leave',
            }),
          ),
          openingBalance: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The initial number of hours assigned when the leave was added to the employee',
            }),
          ),
          rateAccruedHourly: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The number of hours added to the leave balance for every hour worked by the employee. This is normally 0, unless the scheduleOfAccrual chosen is "OnHourWorked"',
            }),
          ),
          scheduleOfAccrualDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'The date when an employee becomes entitled to their accrual. Only applicable when scheduleOfAccrual is "OnAnniversaryDate"',
              jsonSchemaExamples: ['2024-04-01'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeLeaveTypeObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployeesEmployeeIDPaymentMethods: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentMethodObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployeesEmployeeIDPaymentMethods: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          paymentMethod: Schema.Literals(['Cheque', 'Electronically', 'Manual']).annotate({
            description: 'The payment method code',
          }),
          bankAccounts: Schema.optionalKey(Schema.Array(BankAccountSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentMethodObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployeesEmployeeIDPayTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeePayTemplateObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployeesEmployeeIDPayTemplatesEarnings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          payTemplateEarningID: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'The Xero identifier for the earnings template',
            }),
          ),
          ratePerUnit: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The rate per unit' }),
          ),
          numberOfUnits: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The rate per unit' }),
          ),
          fixedAmount: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The fixed amount per period' }),
          ),
          earningsRateID: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'The corresponding earnings rate identifier',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The read-only name of the Earning Template.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EarningsTemplateObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          PayTemplateEarningID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
          }),
          payTemplateEarningID: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'The Xero identifier for the earnings template',
            }),
          ),
          ratePerUnit: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The rate per unit' }),
          ),
          numberOfUnits: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The rate per unit' }),
          ),
          fixedAmount: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The fixed amount per period' }),
          ),
          earningsRateID: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'The corresponding earnings rate identifier',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The read-only name of the Earning Template.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EarningsTemplateObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          PayTemplateEarningID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployeesEmployeeIDPaytemplateearnings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          body: EarningsTemplatesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeePayTemplatesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployeesEmployeeIDSalaryAndWages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SalaryAndWagesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployeesEmployeeIDSalaryAndWages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          salaryAndWagesID: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Xero unique identifier for a salary and wages record',
            }),
          ),
          earningsRateID: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Xero unique identifier for an earnings rate',
          }),
          numberOfUnitsPerWeek: Schema.Number.annotate({
            description: 'The Number of Units per week for the corresponding salary and wages',
          }),
          ratePerUnit: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The rate of each unit for the corresponding salary and wages',
            }),
          ),
          numberOfUnitsPerDay: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The Number of Units per day for the corresponding salary and wages',
            }),
          ),
          effectiveFrom: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: 'The effective date of the corresponding salary and wages' }),
          annualSalary: Schema.Number.annotate({ description: 'The annual salary' }),
          status: Schema.Literals(['Active', 'Pending', 'History']).annotate({
            description: 'The current status of the corresponding salary and wages',
          }),
          paymentType: Schema.Literals(['Salary', 'Hourly']).annotate({
            description: 'The type of the payment of the corresponding salary and wages',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SalaryAndWageObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          SalaryAndWagesID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SalaryAndWagesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          SalaryAndWagesID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
          }),
          salaryAndWagesID: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Xero unique identifier for a salary and wages record',
            }),
          ),
          earningsRateID: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Xero unique identifier for an earnings rate',
          }),
          numberOfUnitsPerWeek: Schema.Number.annotate({
            description: 'The Number of Units per week for the corresponding salary and wages',
          }),
          ratePerUnit: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The rate of each unit for the corresponding salary and wages',
            }),
          ),
          numberOfUnitsPerDay: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The Number of Units per day for the corresponding salary and wages',
            }),
          ),
          effectiveFrom: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: 'The effective date of the corresponding salary and wages' }),
          annualSalary: Schema.Number.annotate({ description: 'The annual salary' }),
          status: Schema.Literals(['Active', 'Pending', 'History']).annotate({
            description: 'The current status of the corresponding salary and wages',
          }),
          paymentType: Schema.Literals(['Salary', 'Hourly']).annotate({
            description: 'The type of the payment of the corresponding salary and wages',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SalaryAndWageObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          SalaryAndWagesID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
