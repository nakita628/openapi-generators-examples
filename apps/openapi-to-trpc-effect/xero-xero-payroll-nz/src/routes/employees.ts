import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AddressSchema,
  BankAccountSchema,
  EarningsTemplateObjectSchema,
  EarningsTemplatesSchema,
  EmployeeEarningsTemplatesSchema,
  EmployeeLeaveBalancesSchema,
  EmployeeLeaveObjectSchema,
  EmployeeLeaveSetupObjectSchema,
  EmployeeLeaveTypeObjectSchema,
  EmployeeLeaveTypesSchema,
  EmployeeLeavesSchema,
  EmployeeObjectSchema,
  EmployeeOpeningBalancesObjectSchema,
  EmployeeOpeningBalancesSchema,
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
          title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Title of the employee',
              jsonSchemaExamples: ['Mrs'],
            }),
          ),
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
          gender: Schema.optionalKey(
            Schema.Literals(['M', 'F']).annotate({
              description: 'The employee’s gender',
              jsonSchemaExamples: ['F'],
            }),
          ),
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
          jobTitle: Schema.optionalKey(
            Schema.String.annotate({
              description: "Employee's job title",
              jsonSchemaExamples: ['General Manager'],
            }),
          ),
          engagementType: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Engagement type of the employee',
              jsonSchemaExamples: ['Permanent'],
            }),
          ),
          fixedTermEndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'End date for an employee with a fixed-term engagement type',
              jsonSchemaExamples: ['2020-01-19'],
            }),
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
          payRunCalendarID: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Xero unique identifier for the payrun calendar for the employee (Deprecated in version 1.1.6)',
            }),
          ),
          startDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: 'Start date of the employment (YYYY-MM-DD)' }),
          engagementType: Schema.String.annotate({
            description: 'Engagement type of the employee',
            jsonSchemaExamples: ['Permanent'],
          }),
          fixedTermEndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'End date for an employee with a fixed-term engagement type',
              jsonSchemaExamples: ['2020-01-19'],
            }),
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
  postEmployeesEmployeeIDTax: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          irdNumber: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The IRD Number.',
              jsonSchemaExamples: [111111111],
            }),
          ),
          taxCode: Schema.optionalKey(TaxCodeSchema),
          specialTaxRatePercentage: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Special tax rate percentage.',
              jsonSchemaExamples: [17.5],
            }),
          ),
          hasSpecialStudentLoanRate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Does the employee have a special student loan rate?',
              jsonSchemaExamples: [true],
            }),
          ),
          specialStudentLoanRatePercentage: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The employee student loan rate percentage.',
              jsonSchemaExamples: [2],
            }),
          ),
          isEligibleForKiwiSaver: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'The employee eligibility for KiwiSaver. Deprecated, replaced by kiwiSaverStatus. Omit this field from POST requests.',
              jsonSchemaExamples: [true],
              jsonSchemaDeprecated: true,
            }),
          ),
          esctRatePercentage: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Employer superannuation contribution tax rate.',
              jsonSchemaExamples: [1],
            }),
          ),
          kiwiSaverContributions: Schema.optionalKey(
            Schema.Literals([
              'MakeContributions',
              'OptOut',
              'OnAContributionsHoliday',
              'OnASavingsSuspension',
              'NotCurrentlyAKiwiSaverMember',
            ]).annotate({
              description:
                "Contribution Option which can be 'MakeContributions' 'OptOut', 'OnAContributionsHoliday', 'OnASavingsSuspension', 'NotCurrentlyAKiwiSaverMember' for employees without a KiwiSaver membership",
              jsonSchemaExamples: ['MakeContributions'],
            }),
          ),
          kiwiSaverStatus: Schema.optionalKey(
            Schema.Literals([
              'ActiveKiwiSaverMember',
              'AutomaticallyEnrolledIntoKiwiSaver',
              'EmployedForLessThan28Days',
              'NotRequiredToBeAutomaticallyEnrolled',
              'OptedIntoKiwiSaver',
              'NotEligibleForKiwiSaver',
            ]).annotate({
              description:
                'KiwiSaver eligibility. Required in POST requests for all tax codes except WT and NSW.',
              jsonSchemaExamples: ['ActiveKiwiSaverMember'],
            }),
          ),
          kiwiSaverEmployeeContributionRatePercentage: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Employee Contribution percentage.',
              jsonSchemaExamples: [4],
            }),
          ),
          kiwiSaverEmployerContributionRatePercentage: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Employer Contribution percentage.',
              jsonSchemaExamples: [10],
            }),
          ),
          kiwiSaverEmployerSalarySacrificeContributionRatePercentage: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Employer Contribution through Salary Sacrifice percentage.',
              jsonSchemaExamples: [2],
            }),
          ),
          kiwiSaverOptOutDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'Opt Out Date.',
              jsonSchemaExamples: ['2020-06-01T00:00:00'],
            }),
          ),
          kiwiSaverContributionHolidayEndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'Contribution holiday expiry date or end date.',
              jsonSchemaExamples: ['2019-06-01T00:00:00'],
            }),
          ),
          hasStudentLoanBalance: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Does the employee have a remaining student loan balance? Set a remaining balance if you have received a letter from IR.',
              jsonSchemaExamples: [false],
            }),
          ),
          studentLoanBalance: Schema.optionalKey(
            Schema.Number.annotate({
              description: "The employee's student loan balance shown on the letter from IR.",
              jsonSchemaExamples: [30],
            }),
          ),
          studentLoanAsAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'The date of the letter from IR.',
              jsonSchemaExamples: ['2020-07-01T00:00:00'],
            }),
          ),
          registeredForGST: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Is the employee registered for GST? Required in POST requests when taxCode is WT.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeTaxObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployeesEmployeeIDOpeningBalances: t.procedure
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
  postEmployeesEmployeeIDOpeningBalances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          body: EmployeeOpeningBalancesSchema,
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
  getEmployeesEmployeeIDLeavePeriods: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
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
  postEmployeesEmployeeIDLeaveSetup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          includeHolidayPay: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Identifier if holiday pay will be included in each payslip',
              jsonSchemaExamples: [false],
            }),
          ),
          holidayPayOpeningBalance: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Initial holiday pay balance. A percentage — usually 8% — of gross earnings since their last work anniversary.',
              jsonSchemaExamples: [10.5],
            }),
          ),
          annualLeaveOpeningBalance: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Initial annual leave balance. The balance at their last anniversary, less any leave taken since then and excluding accrued annual leave.',
              jsonSchemaExamples: [25.89],
            }),
          ),
          negativeAnnualLeaveBalancePaidAmount: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The dollar value of annual leave opening balance if negative.',
              jsonSchemaExamples: [10],
            }),
          ),
          SickLeaveToAccrueAnnually: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Number of units accrued annually for sick leave. The type of units is determined by the property "TypeOfUnitsToAccrue" on the "Sick Leave" leave type',
              jsonSchemaExamples: [100.5],
            }),
          ),
          SickLeaveMaximumToAccrue: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Maximum number of units accrued annually for sick leave. The type of units is determined by the property "TypeOfUnitsToAccrue" on the "Sick Leave" leave type',
              jsonSchemaExamples: [200.5],
            }),
          ),
          sickLeaveOpeningBalance: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                "Initial sick leave balance. This will be positive unless they've taken sick leave in advance",
              jsonSchemaExamples: [10.5],
            }),
          ),
          SickLeaveScheduleOfAccrual: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Set Schedule of Accrual Type for Sick Leave',
              jsonSchemaExamples: ['OnAnniversaryDate'],
            }),
          ),
          SickLeaveAnniversaryDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'If Sick Leave Schedule of Accrual is "OnAnniversaryDate", this is the date when entitled to Sick Leave. When null the Employee\'s start date is used as the anniversary date',
              jsonSchemaExamples: ['2020-01-19'],
            }),
          ),
          AnnualLeaveAnniversaryDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                "The first date the employee will accrue Annual Leave. When null the Employee's start date is used as the anniversary date",
              jsonSchemaExamples: ['2020-01-19'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeLeaveSetupObjectSchema))
    .mutation(() => {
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
          leaveTypeID: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'The Xero identifier for leave type',
            }),
          ),
          scheduleOfAccrual: Schema.optionalKey(
            Schema.Literals([
              'AnnuallyAfter6Months',
              'OnAnniversaryDate',
              'PercentageOfGrossEarnings',
              'NoAccruals',
            ]).annotate({ description: 'The schedule of accrual' }),
          ),
          unitsAccruedAnnually: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The number of units accrued for the leave annually. This is 0 when the ScheduleOfAccrual chosen is "NoAccruals"',
            }),
          ),
          typeOfUnitsToAccrue: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The type of units accrued for the leave annually',
            }),
          ),
          maximumToAccrue: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The maximum number of units that can be accrued for the leave',
            }),
          ),
          openingBalance: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The initial number of units assigned when the leave was added to the employee',
            }),
          ),
          openingBalanceTypeOfUnits: Schema.optionalKey(
            Schema.String.annotate({ description: 'The type of units for the opening balance' }),
          ),
          rateAccruedHourly: Schema.optionalKey(
            Schema.Number.annotate({ description: 'not supported in Payroll NZ' }),
          ),
          percentageOfGrossEarnings: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Specific for scheduleOfAccrual having percentage of gross earnings. Identifies how much percentage of gross earnings is accrued per pay period.',
            }),
          ),
          includeHolidayPayEveryPay: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Specific to Holiday pay. Flag determining if pay for leave type is added on each pay run.',
            }),
          ),
          showAnnualLeaveInAdvance: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Specific to Annual Leave. Flag to include leave available to take in advance in the balance in the payslip',
            }),
          ),
          annualLeaveTotalAmountPaid: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Specific to Annual Leave. Annual leave balance in dollars',
            }),
          ),
          scheduleOfAccrualDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'The date when an employee becomes entitled to their accrual.',
              jsonSchemaExamples: ['2020-01-19'],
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
          paymentMethod: Schema.optionalKey(
            Schema.Literals(['Cheque', 'Electronically', 'Manual']).annotate({
              description: 'The payment method code',
            }),
          ),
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
    .output(Schema.toStandardSchemaV1(EmployeePayTemplatesSchema))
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
    .output(Schema.toStandardSchemaV1(EarningsTemplateObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployeesEmployeeIDPayTemplateEarnings: t.procedure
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
    .output(Schema.toStandardSchemaV1(EmployeeEarningsTemplatesSchema))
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
          numberOfUnitsPerDay: Schema.Number.annotate({
            description: 'The Number of Units per day for the corresponding salary and wages',
          }),
          daysPerWeek: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The days per week for the salary.' }),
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
          workPatternType: Schema.optionalKey(
            Schema.Literals(['DaysAndHours', 'RegularWeek']).annotate({
              description: 'The type of the Working Pattern of the corresponding salary and wages',
            }),
          ),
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
          numberOfUnitsPerDay: Schema.Number.annotate({
            description: 'The Number of Units per day for the corresponding salary and wages',
          }),
          daysPerWeek: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The days per week for the salary.' }),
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
          workPatternType: Schema.optionalKey(
            Schema.Literals(['DaysAndHours', 'RegularWeek']).annotate({
              description: 'The type of the Working Pattern of the corresponding salary and wages',
            }),
          ),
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
    .output(Schema.toStandardSchemaV1(SalaryAndWageObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployeesEmployeeIDWorkingPatterns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeWorkingPatternsObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployeesEmployeeIDWorkingPatterns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          effectiveFrom: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: 'The effective date of the corresponding salary and wages' }),
          workingWeeks: WorkingWeeksSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeWorkingPatternWithWorkingWeeksObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          EmployeeWorkingPatternID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09f3b118db9c'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeWorkingPatternWithWorkingWeeksObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          EmployeeWorkingPatternID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09f3b118db9c'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmployeeLeaveObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
