import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  EmployeeSchema,
  EmployeesSchema,
  LeaveApplicationSchema,
  LeaveApplicationsSchema,
  PayItemSchema,
  PayItemsSchema,
  PayRunSchema,
  PayRunsSchema,
  PayrollCalendarSchema,
  PayrollCalendarsSchema,
  PayslipObjectSchema,
  PayslipsSchema,
  SettingsObjectSchema,
  SuperFundProductsSchema,
  SuperFundSchema,
  SuperFundsSchema,
  TimesheetObjectSchema,
  TimesheetSchema,
  TimesheetsSchema,
} from './components'

export const contract = {
  getEmployees: oc
    .route({
      method: 'GET',
      path: '/Employees',
      tags: ['PayrollAu'],
      summary: 'Searches payroll employees',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        where: v.optional(v.string()),
        order: v.optional(v.string()),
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
    .output(EmployeesSchema),
  postEmployees: oc
    .route({
      method: 'POST',
      path: '/Employees',
      tags: ['PayrollAu'],
      summary: 'Creates a payroll employee',
      successDescription: 'A successful request',
    })
    .input(v.array(EmployeeSchema))
    .output(EmployeesSchema),
  getEmployeesEmployeeID: oc
    .route({
      method: 'GET',
      path: '/Employees/{EmployeeID}',
      tags: ['PayrollAu'],
      summary: "Retrieves an employee's detail by unique employee id",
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
    .output(EmployeesSchema),
  postEmployeesEmployeeID: oc
    .route({
      method: 'POST',
      path: '/Employees/{EmployeeID}',
      tags: ['PayrollAu'],
      summary: "Updates an employee's detail",
      description: 'Update properties on a single employee',
      successDescription: 'A successful request',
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
    .output(EmployeesSchema),
  getLeaveApplications: oc
    .route({
      method: 'GET',
      path: '/LeaveApplications',
      tags: ['PayrollAu'],
      summary: 'Retrieves leave applications',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        where: v.optional(v.string()),
        order: v.optional(v.string()),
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
    .output(LeaveApplicationsSchema),
  postLeaveApplications: oc
    .route({
      method: 'POST',
      path: '/LeaveApplications',
      tags: ['PayrollAu'],
      summary: 'Creates a leave application',
      successDescription: 'A successful request',
    })
    .input(v.array(LeaveApplicationSchema))
    .output(LeaveApplicationsSchema),
  getLeaveApplicationsV2: oc
    .route({
      method: 'GET',
      path: '/LeaveApplications/v2',
      tags: ['PayrollAu'],
      summary: 'Retrieves leave applications including leave requests',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        where: v.optional(v.string()),
        order: v.optional(v.string()),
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
    .output(LeaveApplicationsSchema),
  getLeaveApplicationsLeaveApplicationID: oc
    .route({
      method: 'GET',
      path: '/LeaveApplications/{LeaveApplicationID}',
      tags: ['PayrollAu'],
      summary: 'Retrieves a leave application by a unique leave application id',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        LeaveApplicationID: v.pipe(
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
    .output(LeaveApplicationsSchema),
  postLeaveApplicationsLeaveApplicationID: oc
    .route({
      method: 'POST',
      path: '/LeaveApplications/{LeaveApplicationID}',
      tags: ['PayrollAu'],
      summary: 'Updates a specific leave application',
      successDescription: 'A successful request',
    })
    .input(
      v.object({
        LeaveApplicationID: v.pipe(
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
    .output(LeaveApplicationsSchema),
  postLeaveApplicationsLeaveApplicationIDApprove: oc
    .route({
      method: 'POST',
      path: '/LeaveApplications/{LeaveApplicationID}/approve',
      tags: ['PayrollAu'],
      summary: 'Approve a requested leave application by a unique leave application id',
      successDescription: 'Application successfully approved',
    })
    .input(
      v.object({
        LeaveApplicationID: v.pipe(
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
    .output(LeaveApplicationsSchema),
  postLeaveApplicationsLeaveApplicationIDReject: oc
    .route({
      method: 'POST',
      path: '/LeaveApplications/{LeaveApplicationID}/reject',
      tags: ['PayrollAu'],
      summary: 'Reject a leave application by a unique leave application id',
      successDescription: 'Application successfully rejected',
    })
    .input(
      v.object({
        LeaveApplicationID: v.pipe(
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
    .output(LeaveApplicationsSchema),
  getPayItems: oc
    .route({
      method: 'GET',
      path: '/PayItems',
      tags: ['PayrollAu'],
      summary: 'Retrieves pay items',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        where: v.optional(v.string()),
        order: v.optional(v.string()),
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
    .output(PayItemsSchema),
  postPayItems: oc
    .route({
      method: 'POST',
      path: '/PayItems',
      tags: ['PayrollAu'],
      summary: 'Creates a pay item',
      successDescription: 'A successful request - currently returns empty array for JSON',
    })
    .input(PayItemSchema)
    .output(PayItemsSchema),
  getPayrollCalendars: oc
    .route({
      method: 'GET',
      path: '/PayrollCalendars',
      tags: ['PayrollAu'],
      summary: 'Retrieves payroll calendars',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        where: v.optional(v.string()),
        order: v.optional(v.string()),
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
    .output(PayrollCalendarsSchema),
  postPayrollCalendars: oc
    .route({
      method: 'POST',
      path: '/PayrollCalendars',
      tags: ['PayrollAu'],
      summary: 'Creates a Payroll Calendar',
      successDescription: 'A successful request',
    })
    .input(v.array(PayrollCalendarSchema))
    .output(PayrollCalendarsSchema),
  getPayrollCalendarsPayrollCalendarID: oc
    .route({
      method: 'GET',
      path: '/PayrollCalendars/{PayrollCalendarID}',
      tags: ['PayrollAu'],
      summary: 'Retrieves payroll calendar by using a unique payroll calendar ID',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        PayrollCalendarID: v.pipe(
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
    .output(PayrollCalendarsSchema),
  getPayRuns: oc
    .route({
      method: 'GET',
      path: '/PayRuns',
      tags: ['PayrollAu'],
      summary: 'Retrieves pay runs',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        where: v.optional(v.string()),
        order: v.optional(v.string()),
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
    .output(PayRunsSchema),
  postPayRuns: oc
    .route({
      method: 'POST',
      path: '/PayRuns',
      tags: ['PayrollAu'],
      summary: 'Creates a pay run',
      successDescription: 'A successful request',
    })
    .input(v.array(PayRunSchema))
    .output(PayRunsSchema),
  getPayRunsPayRunID: oc
    .route({
      method: 'GET',
      path: '/PayRuns/{PayRunID}',
      tags: ['PayrollAu'],
      summary: 'Retrieves a pay run by using a unique pay run id',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        PayRunID: v.pipe(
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
    .output(PayRunsSchema),
  postPayRunsPayRunID: oc
    .route({
      method: 'POST',
      path: '/PayRuns/{PayRunID}',
      tags: ['PayrollAu'],
      summary: 'Updates a pay run',
      description: 'Update properties on a single PayRun',
      successDescription: 'A successful request',
    })
    .input(
      v.object({
        PayRunID: v.pipe(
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
    .output(PayRunsSchema),
  getPayslipPayslipID: oc
    .route({
      method: 'GET',
      path: '/Payslip/{PayslipID}',
      tags: ['PayrollAu'],
      summary: 'Retrieves for a payslip by a unique payslip id',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        PayslipID: v.pipe(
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
    .output(PayslipObjectSchema),
  postPayslipPayslipID: oc
    .route({
      method: 'POST',
      path: '/Payslip/{PayslipID}',
      tags: ['PayrollAu'],
      summary: 'Updates a payslip',
      description: 'Update lines on a single payslips',
      successDescription: 'A successful request - currently returns empty array for JSON',
    })
    .input(
      v.object({
        PayslipID: v.pipe(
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
    .output(PayslipsSchema),
  getSettings: oc
    .route({
      method: 'GET',
      path: '/Settings',
      tags: ['PayrollAu'],
      summary: 'Retrieves payroll settings',
      successDescription: 'payroll settings',
    })
    .output(SettingsObjectSchema),
  getSuperfunds: oc
    .route({
      method: 'GET',
      path: '/Superfunds',
      tags: ['PayrollAu'],
      summary: 'Retrieves superfunds',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        where: v.optional(v.string()),
        order: v.optional(v.string()),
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
    .output(SuperFundsSchema),
  postSuperfunds: oc
    .route({
      method: 'POST',
      path: '/Superfunds',
      tags: ['PayrollAu'],
      summary: 'Creates a superfund',
      successDescription: 'A successful request',
    })
    .input(v.array(SuperFundSchema))
    .output(SuperFundsSchema),
  getSuperfundsSuperFundID: oc
    .route({
      method: 'GET',
      path: '/Superfunds/{SuperFundID}',
      tags: ['PayrollAu'],
      summary: 'Retrieves a superfund by using a unique superfund ID',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        SuperFundID: v.pipe(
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
    .output(SuperFundsSchema),
  postSuperfundsSuperFundID: oc
    .route({
      method: 'POST',
      path: '/Superfunds/{SuperFundID}',
      tags: ['PayrollAu'],
      summary: 'Updates a superfund',
      description: 'Update properties on a single Superfund',
      successDescription: 'A successful request',
    })
    .input(
      v.object({
        SuperFundID: v.pipe(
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
    .output(SuperFundsSchema),
  getSuperfundProducts: oc
    .route({
      method: 'GET',
      path: '/SuperfundProducts',
      tags: ['PayrollAu'],
      summary: 'Retrieves superfund products',
      successDescription: 'search results matching criteria',
    })
    .input(v.object({ ABN: v.optional(v.string()), USI: v.optional(v.string()) }))
    .output(SuperFundProductsSchema),
  getTimesheets: oc
    .route({
      method: 'GET',
      path: '/Timesheets',
      tags: ['PayrollAu'],
      summary: 'Retrieves timesheets',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        where: v.optional(v.string()),
        order: v.optional(v.string()),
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
    .output(TimesheetsSchema),
  postTimesheets: oc
    .route({
      method: 'POST',
      path: '/Timesheets',
      tags: ['PayrollAu'],
      summary: 'Creates a timesheet',
      successDescription: 'A successful request',
    })
    .input(v.array(TimesheetSchema))
    .output(TimesheetsSchema),
  getTimesheetsTimesheetID: oc
    .route({
      method: 'GET',
      path: '/Timesheets/{TimesheetID}',
      tags: ['PayrollAu'],
      summary: 'Retrieves a timesheet by using a unique timesheet id',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        TimesheetID: v.pipe(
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
    .output(TimesheetObjectSchema),
  postTimesheetsTimesheetID: oc
    .route({
      method: 'POST',
      path: '/Timesheets/{TimesheetID}',
      tags: ['PayrollAu'],
      summary: 'Updates a timesheet',
      description: 'Update properties on a single timesheet',
      successDescription: 'A successful request',
    })
    .input(
      v.object({
        TimesheetID: v.pipe(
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
    .output(TimesheetsSchema),
}
