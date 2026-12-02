import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ApiV1AllowanceCreateRequestSerializerSchema,
  ApiV1AllowanceResponseSchema,
  ApiV1AllowancesIndexResponseSchema,
  ApiV1ApprovalFlowRouteResponseSchema,
  ApiV1ApprovalFlowRoutesIndexResponseSchema,
  ApiV1BonusesEmployeePayrollStatementsControllerShowResponseSchema,
  ApiV1BonusesEmployeePayrollStatementsIndexSerializerSchema,
  ApiV1CompaniesEmployeeSerializerSchema,
  ApiV1DeductionCreateRequestSerializerSchema,
  ApiV1DeductionResponseSchema,
  ApiV1DeductionsIndexResponseSchema,
  ApiV1EmployeeGroupMembershipsIndexSerializerSchema,
  ApiV1EmployeeUpdateRequestSerializerSchema,
  ApiV1EmployeeYearendAdjustmentControllerIndexResponseSchema,
  ApiV1EmployeeYearendAdjustmentControllerShowResponseSchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponseSchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponseSchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusResponseSchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponseSchema,
  ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializerSchema,
  ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializerSchema,
  ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema,
  ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializerSchema,
  ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializerSchema,
  ApiV1EmployeeYearendAdjustmentPayrollAndBonusUpdateRequestSerializerSchema,
  ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializerSchema,
  ApiV1EmployeesAllowanceRuleSerializerSchema,
  ApiV1EmployeesAttendanceMinsTagSummaryUpdateRequestSerializerSchema,
  ApiV1EmployeesAttendanceMinsTagUpdateRequestSerializerSchema,
  ApiV1EmployeesAttendanceTagSummariesControllerShowResponseSchema,
  ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponseSchema,
  ApiV1EmployeesAttendanceTagSummaryUpdateRequestSerializerSchema,
  ApiV1EmployeesAttendanceTagUpdateRequestSerializerSchema,
  ApiV1EmployeesAttendanceTagsControllerIndexResponseSchema,
  ApiV1EmployeesAttendanceTagsControllerShowResponseSchema,
  ApiV1EmployeesAttendanceTagsControllerUpdateResponseSchema,
  ApiV1EmployeesBankAccountRuleUpdateRequestSerializerSchema,
  ApiV1EmployeesBankAccountRulesControllerShowResponseSchema,
  ApiV1EmployeesBankAccountRulesControllerUpdateResponseSchema,
  ApiV1EmployeesBasicPayRuleUpdateRequestSerializerSchema,
  ApiV1EmployeesBasicPayRulesControllerShowResponseSchema,
  ApiV1EmployeesBasicPayRulesControllerUpdateResponseSchema,
  ApiV1EmployeesControllerCreateBodySchema,
  ApiV1EmployeesControllerCreateResponseSchema,
  ApiV1EmployeesControllerShowResponseSchema,
  ApiV1EmployeesControllerUpdateResponseSchema,
  ApiV1EmployeesDeductionRuleSerializerSchema,
  ApiV1EmployeesDeductionRuleUpdateRequestSerializerSchema,
  ApiV1EmployeesDeductionRulesControllerUpdateResponseSchema,
  ApiV1EmployeesDependentRuleUpdateRequestSerializerSchema,
  ApiV1EmployeesDependentRulesControllerBulkUpdateResponseSchema,
  ApiV1EmployeesDependentRulesControllerIndexResponseSchema,
  ApiV1EmployeesGroupMembershipsIndexSerializerSchema,
  ApiV1EmployeesHealthInsuranceRuleUpdateRequestSerializerSchema,
  ApiV1EmployeesHealthInsuranceRulesControllerShowResponseSchema,
  ApiV1EmployeesHealthInsuranceRulesControllerUpdateResponseSchema,
  ApiV1EmployeesIndexSerializerSchema,
  ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponseSchema,
  ApiV1EmployeesProfileRuleUpdateRequestSerializerSchema,
  ApiV1EmployeesProfileRulesControllerShowResponseSchema,
  ApiV1EmployeesProfileRulesControllerUpdateResponseSchema,
  ApiV1EmployeesTimeClocksControllerAvailableTypesResponseSchema,
  ApiV1EmployeesTimeClocksControllerCreateResponseSchema,
  ApiV1EmployeesTimeClocksControllerIndexResponseSchema,
  ApiV1EmployeesTimeClocksControllerShowResponseSchema,
  ApiV1EmployeesWelfarePensionInsuranceRuleUpdateRequestSerializerSchema,
  ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponseSchema,
  ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateResponseSchema,
  ApiV1EmployeesWorkRecordSerializerSchema,
  ApiV1EmployeesWorkRecordSummarySerializerSchema,
  ApiV1EmployeesWorkRecordsControllerUpdateBodySchema,
  ApiV1GroupCreateRequestSchema,
  ApiV1GroupResponseSchema,
  ApiV1GroupUpdateRequestParamsSchema,
  ApiV1GroupsIndexResponseSchema,
  ApiV1MonthlyAttendanceCreateRequestSchema,
  ApiV1MonthlyAttendanceIndexResponseSchema,
  ApiV1MonthlyAttendanceResponseSchema,
  ApiV1OvertimeWorkIndexResponseSchema,
  ApiV1OvertimeWorkRequestSchema,
  ApiV1OvertimeWorkResponseSchema,
  ApiV1PaidHolidayIndexResponseSchema,
  ApiV1PaidHolidayRequestSchema,
  ApiV1PaidHolidayResponseSchema,
  ApiV1PositionIndexResponseSchema,
  ApiV1PositionRequestParamsSchema,
  ApiV1PositionRequestSchema,
  ApiV1PositionResponseSchema,
  ApiV1SalariesEmployeePayrollStatementsControllerIndexResponseSchema,
  ApiV1SalariesEmployeePayrollStatementsControllerShowResponseSchema,
  ApiV1UsersMeSerializerSchema,
  ApiV1WorkTimeIndexResponseParamsSchema,
  ApiV1WorkTimeResponseParamsSchema,
  ApiV1specialHolidayIndexResponseSchema,
  ApiV1specialHolidayRequestSchema,
  ApiV1specialHolidayResponseSchema,
  LegacyApiV1EmployeesWorkRecordSerializerSchema,
  LegacyApiV1EmployeesWorkRecordsControllerUpdateBodySchema,
  LegacyApiV1PaidHolidayRequestSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1UsersMe: t.procedure.output(ApiV1UsersMeSerializerSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CompaniesCompanyIdEmployees: t.procedure
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [50] }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.metadata({ examples: [0] }),
          ),
        ),
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        with_no_payroll_calculation: v.optional(v.boolean(), false),
      }),
    )
    .output(v.array(ApiV1CompaniesEmployeeSerializerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Employees: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        year: v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
        month: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12)),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [50] }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.metadata({ examples: [0] }),
          ),
        ),
        with_no_payroll_calculation: v.optional(v.boolean(), false),
      }),
    )
    .output(ApiV1EmployeesIndexSerializerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Employees: t.procedure
    .input(ApiV1EmployeesControllerCreateBodySchema)
    .output(ApiV1EmployeesControllerCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesId: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        year: v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
        month: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12)),
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .output(ApiV1EmployeesControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('更新対象事業所ID（必須）'),
          v.metadata({ examples: [1] }),
        ),
        year: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(2000),
              v.maxValue(2100),
            ),
            v.description('更新対象年\n- 給与計算対象の従業員情報の場合は必須になります。'),
            v.metadata({ examples: [2021] }),
          ),
        ),
        month: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(12),
            ),
            v.description(
              '更新対象月\n- 給与計算対象の従業員情報の場合は必須になります。\n- 締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。\n- 翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        employee: ApiV1EmployeeUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeesControllerUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1EmployeesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdProfileRule: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        year: v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
        month: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12)),
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .output(ApiV1EmployeesProfileRulesControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdProfileRule: t.procedure
    .input(
      v.object({
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('更新対象事業所ID（必須）'),
        ),
        year: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(2000),
            v.maxValue(2100),
          ),
          v.description('更新対象年（必須）'),
          v.metadata({ examples: [2021] }),
        ),
        month: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(12),
          ),
          v.description(
            '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
          ),
          v.metadata({ examples: [1] }),
        ),
        employee_profile_rule: ApiV1EmployeesProfileRuleUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeesProfileRulesControllerUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdHealthInsuranceRule: t.procedure
    .input(
      v.object({
        company_id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
        ),
        year: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
          v.metadata({ examples: [2021] }),
        ),
        month: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12)),
          v.metadata({ examples: [1] }),
        ),
        employee_id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(ApiV1EmployeesHealthInsuranceRulesControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdHealthInsuranceRule: t.procedure
    .input(
      v.object({
        employee_id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('更新対象事業所ID（必須）'),
          v.metadata({ examples: [1] }),
        ),
        year: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(2000),
            v.maxValue(2100),
          ),
          v.description('更新対象年（必須）'),
          v.metadata({ examples: [2021] }),
        ),
        month: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(12),
          ),
          v.description(
            '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
          ),
          v.metadata({ examples: [1] }),
        ),
        employee_health_insurance_rule:
          ApiV1EmployeesHealthInsuranceRuleUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeesHealthInsuranceRulesControllerUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdWelfarePensionInsuranceRule: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        year: v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
        month: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12)),
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .output(ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdWelfarePensionInsuranceRule: t.procedure
    .input(
      v.object({
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('更新対象事業所ID（必須）'),
        ),
        year: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(2000),
            v.maxValue(2100),
          ),
          v.description('更新対象年（必須）'),
          v.metadata({ examples: [2021] }),
        ),
        month: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(12),
          ),
          v.description(
            '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
          ),
          v.metadata({ examples: [1] }),
        ),
        employee_welfare_pension_insurance_rule:
          ApiV1EmployeesWelfarePensionInsuranceRuleUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdDependentRules: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        year: v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
        month: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12)),
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .output(ApiV1EmployeesDependentRulesControllerIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdDependentRulesBulkUpdate: t.procedure
    .input(
      v.object({
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('更新対象事業所ID（必須）'),
        ),
        year: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(2000),
            v.maxValue(2100),
          ),
          v.description('更新対象年（必須）'),
          v.metadata({ examples: [2021] }),
        ),
        month: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(12),
          ),
          v.description(
            '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
          ),
          v.metadata({ examples: [1] }),
        ),
        employee_dependent_rules: v.pipe(
          v.array(ApiV1EmployeesDependentRuleUpdateRequestSerializerSchema),
          v.description('家族情報ルール'),
        ),
      }),
    )
    .output(ApiV1EmployeesDependentRulesControllerBulkUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdBankAccountRule: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        year: v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
        month: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12)),
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .output(ApiV1EmployeesBankAccountRulesControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdBankAccountRule: t.procedure
    .input(
      v.object({
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('更新対象事業所ID（必須）'),
        ),
        year: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(2000),
            v.maxValue(2100),
          ),
          v.description('更新対象年（必須）'),
          v.metadata({ examples: [2021] }),
        ),
        month: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(12),
          ),
          v.description(
            '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
          ),
          v.metadata({ examples: [1] }),
        ),
        employee_bank_account_rule: ApiV1EmployeesBankAccountRuleUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeesBankAccountRulesControllerUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdBasicPayRule: t.procedure
    .input(
      v.object({
        company_id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
        ),
        year: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
          v.metadata({ examples: [2021] }),
        ),
        month: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12)),
          v.metadata({ examples: [1] }),
        ),
        employee_id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(ApiV1EmployeesBasicPayRulesControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdBasicPayRule: t.procedure
    .input(
      v.object({
        employee_id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('更新対象事業所ID（必須）'),
          v.metadata({ examples: [1] }),
        ),
        year: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(2000),
            v.maxValue(2100),
          ),
          v.description('更新対象年（必須）'),
          v.metadata({ examples: [2021] }),
        ),
        month: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(12),
          ),
          v.description(
            '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
          ),
          v.metadata({ examples: [1] }),
        ),
        employee_basic_pay_rule: ApiV1EmployeesBasicPayRuleUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeesBasicPayRulesControllerUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdAllowanceRules: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        year: v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
        month: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12)),
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .output(
      v.object({ employee_allowance_rules: v.array(ApiV1EmployeesAllowanceRuleSerializerSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdAllowanceRules: t.procedure
    .input(
      v.object({
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('事業所ID'),
          v.metadata({ examples: [1] }),
        ),
        year: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(2000),
            v.maxValue(2100),
          ),
          v.description('対象年'),
          v.metadata({ examples: [2024] }),
        ),
        month: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(12),
          ),
          v.description('対象月'),
          v.metadata({ examples: [6] }),
        ),
        employee_allowance_rule: v.object({
          allowance_id: v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(2147483647),
            ),
            v.description('手当ID'),
            v.metadata({ examples: [1] }),
          ),
          amount: v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-99999999),
              v.maxValue(99999999),
            ),
            v.description('金額（数値のみ）'),
            v.metadata({ examples: [30000] }),
          ),
        }),
      }),
    )
    .output(
      v.partial(v.object({ employee_allowance_rule: ApiV1EmployeesAllowanceRuleSerializerSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1EmployeesEmployeeIdAllowanceRulesId: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        year: v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
        month: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12)),
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdDeductionRules: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        year: v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
        month: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12)),
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .output(
      v.object({ employee_deduction_rules: v.array(ApiV1EmployeesDeductionRuleSerializerSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdDeductionRules: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        year: v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
        month: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12)),
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        employee_deduction_rule: ApiV1EmployeesDeductionRuleUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeesDeductionRulesControllerUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1EmployeesEmployeeIdDeductionRulesId: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        year: v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
        month: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12)),
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdProfileCustomFields: t.procedure
    .input(
      v.object({
        company_id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
        ),
        year: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
          v.metadata({ examples: [2021] }),
        ),
        month: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12)),
          v.metadata({ examples: [1] }),
        ),
        employee_id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdWorkRecordsDate: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      }),
    )
    .output(
      v.union([
        ApiV1EmployeesWorkRecordSerializerSchema,
        LegacyApiV1EmployeesWorkRecordSerializerSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdWorkRecordsDate: t.procedure
    .input(
      v.object({
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
        body: v.union([
          ApiV1EmployeesWorkRecordsControllerUpdateBodySchema,
          LegacyApiV1EmployeesWorkRecordsControllerUpdateBodySchema,
        ]),
      }),
    )
    .output(ApiV1EmployeesWorkRecordSerializerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1EmployeesEmployeeIdWorkRecordsDate: t.procedure
    .input(
      v.object({
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
        company_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonth: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        work_records: v.optional(v.boolean()),
        employee_id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
        ),
        year: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
          v.metadata({ examples: [2021] }),
        ),
        month: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12)),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(ApiV1EmployeesWorkRecordSummarySerializerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonth: t.procedure
    .input(
      v.object({
        employee_id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
        ),
        year: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
          v.metadata({ examples: [2021] }),
        ),
        month: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12)),
          v.metadata({ examples: [1] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('事業所ID（必須）'),
          v.metadata({ examples: [1] }),
        ),
        work_days: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
              v.minValue(0),
              v.maxValue(31),
            ),
            v.description('総勤務日数'),
          ),
        ),
        work_days_on_weekdays: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
              v.minValue(0),
              v.maxValue(31),
            ),
            v.description('所定労働日の勤務日数'),
          ),
        ),
        work_days_on_prescribed_holidays: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
              v.minValue(0),
              v.maxValue(31),
            ),
            v.description('所定休日の勤務日数'),
          ),
        ),
        work_days_on_legal_holidays: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
              v.minValue(0),
              v.maxValue(31),
            ),
            v.description('法定休日の勤務日数'),
          ),
        ),
        total_work_mins: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description('労働時間（分）'),
          ),
        ),
        total_normal_work_mins: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description('所定労働時間（分）'),
          ),
        ),
        total_excess_statutory_work_mins: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description(
              '[deprecated] 給与計算に用いられる法定内残業時間（分） ※ 削除予定のため total_overtime_within_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        total_overtime_within_statutory_work_mins: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description('給与計算に用いられる法定内残業時間（分）'),
          ),
        ),
        total_holiday_work_mins: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description('法定休日労働時間（分）'),
          ),
        ),
        total_latenight_work_mins: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description('深夜労働時間（分）'),
          ),
        ),
        total_actual_excess_statutory_work_mins: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description(
              '[deprecated] 実労働時間ベースの法定内残業時間（分） ※ 削除予定のため total_actual_overtime_within_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        total_actual_overtime_within_statutory_work_mins: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description('実労働時間ベースの法定内残業時間（分）'),
          ),
        ),
        total_overtime_work_mins: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description(
              '[deprecated] 時間外労働時間（分） ※ 削除予定のため total_overtime_excess_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        total_overtime_excess_statutory_work_mins: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description('時間外労働時間（分）'),
          ),
        ),
        total_prescribed_holiday_work_mins: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description('所定休日労働時間（分）'),
          ),
        ),
        num_absences: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
              v.minValue(0),
              v.maxValue(31),
            ),
            v.description('欠勤日数'),
          ),
        ),
        num_absences_for_deduction: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
              v.minValue(0),
              v.maxValue(9999.999),
            ),
            v.description(
              '控除対象の欠勤日数\n\nフレックスタイム制の場合は、指定した値が反映されず無視されます。',
            ),
          ),
        ),
        total_lateness_mins: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description('遅刻時間（分）'),
          ),
        ),
        total_lateness_mins_for_deduction: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description(
              '控除対象の遅刻時間（分）\n\nフレックスタイム制と裁量労働制の場合は、指定した値が反映されず無視されます。',
            ),
          ),
        ),
        total_early_leaving_mins: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description('早退時間（分）'),
          ),
        ),
        total_early_leaving_mins_for_deduction: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description(
              '控除対象の早退時間（分）\n\nフレックスタイム制と裁量労働制の場合は、指定した値が反映されず無視されます。',
            ),
          ),
        ),
        num_paid_holidays: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
              v.minValue(0),
              v.maxValue(31),
            ),
            v.description('有給取得日数'),
          ),
        ),
        total_shortage_work_mins: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description('不足時間（分）（フレックスタイム制でのみ使用）'),
          ),
        ),
        total_deemed_paid_excess_statutory_work_mins: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description(
              '[deprecated] みなし外の法定内残業時間（分）（裁量労働制でのみ使用） ※ 削除予定のため total_deemed_paid_overtime_within_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        total_deemed_paid_overtime_within_statutory_work_mins: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description('みなし外の法定内残業時間（分）（裁量労働制でのみ使用）'),
          ),
        ),
        total_deemed_paid_overtime_except_normal_work_mins: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description('みなし外の時間外労働時間（分）（裁量労働制でのみ使用）'),
          ),
        ),
      }),
    )
    .output(ApiV1EmployeesWorkRecordSummarySerializerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdTimeClocks: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        from_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        ),
        to_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .output(ApiV1EmployeesTimeClocksControllerIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EmployeesEmployeeIdTimeClocks: t.procedure
    .input(
      v.object({
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('(required)'),
        ),
        type: v.pipe(
          v.picklist(['clock_in', 'break_begin', 'break_end', 'clock_out']),
          v.description(
            '打刻種別（required）[clock_in:出勤, break_begin:休憩開始, break_end:休憩終了, clock_out:退勤]の何れか',
          ),
        ),
        base_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
            v.description(
              '打刻日。打刻が日をまたぐ場合に、前日の日付を指定します。(YYYY-MM-DD)(例:2018-07-31)',
            ),
            v.metadata({ examples: ['2018-07-31'] }),
          ),
        ),
        datetime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
            ),
            v.description('打刻時刻。(YYYY-MM-DD&nbsp;HH:MM:SS)(例:2018-07-31&nbsp;08:00:00)'),
            v.metadata({ examples: ['2018-07-31 08:00:00'] }),
          ),
        ),
      }),
    )
    .output(ApiV1EmployeesTimeClocksControllerCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdTimeClocksId: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .output(ApiV1EmployeesTimeClocksControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdTimeClocksAvailableTypes: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        ),
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .output(ApiV1EmployeesTimeClocksControllerAvailableTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdSpecialHolidays: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        employee_id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
        ),
        date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        ),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          employee_special_holidays: v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                    v.minValue(1),
                    v.maxValue(2147483647),
                  ),
                  v.description('特別休暇付与ID'),
                  v.metadata({ examples: [1] }),
                ),
                company_id: v.pipe(
                  v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                    v.minValue(1),
                    v.maxValue(2147483647),
                  ),
                  v.description('事業所ID'),
                  v.metadata({ examples: [1] }),
                ),
                employee_id: v.pipe(
                  v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                    v.minValue(1),
                    v.maxValue(2147483647),
                  ),
                  v.description('従業員ID'),
                  v.metadata({ examples: [1] }),
                ),
                special_holiday_setting_id: v.pipe(
                  v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                    v.minValue(1),
                    v.maxValue(2147483647),
                  ),
                  v.description('特別休暇設定ID'),
                  v.metadata({ examples: [1] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('特別休暇名称'),
                  v.metadata({ examples: ['育休'] }),
                ),
                type_name: v.pipe(
                  v.string(),
                  v.description('特別休暇・休業休職種別名'),
                  v.metadata({ examples: ['育児休業日'] }),
                ),
                paid_type: v.pipe(
                  v.picklist(['paid', 'unpaid']),
                  v.description('有給・無給区分（paid: 有給、unpaid: 無休）'),
                  v.metadata({ examples: ['paid'] }),
                ),
                attendance_rate_calc_type: v.pipe(
                  v.picklist(['in_workdays', 'not_in_workdays', 'not_in_total_workdays']),
                  v.description(
                    '出勤率計算方法（in_workdays: 出勤日数に含める、not_in_workdays: 出勤日数に含めない、not_in_total_workdays: 全労働日に含めない）',
                  ),
                  v.metadata({ examples: ['in_workdays'] }),
                ),
                usage_day: v.pipe(
                  v.picklist(['full', 'half', 'hour']),
                  v.description('最小消化単位（full: 全休、half: 半休、hour: 時間休）'),
                  v.metadata({ examples: ['half'] }),
                ),
                valid_date_from: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                  v.description('有効期間開始日(YYYY-MM-DD)(例:2023-01-01)'),
                ),
                valid_date_to: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                  v.description('有効期間終了日(YYYY-MM-DD)(例:2023-01-31)'),
                ),
                days: v.pipe(
                  v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                    v.minValue(0),
                    v.maxValue(2147483647),
                  ),
                  v.description('付与日数'),
                  v.metadata({ examples: [2] }),
                ),
                used: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                    v.minValue(0),
                    v.maxValue(999999999.9999),
                  ),
                  v.description('使用数'),
                  v.metadata({ examples: [0.5] }),
                ),
                num_days_and_hours_used: v.pipe(
                  v.partial(
                    v.object({
                      days: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description('日数'),
                        v.metadata({ examples: [0.5] }),
                      ),
                      hours: v.pipe(
                        v.pipe(
                          v.number(),
                          v.integer(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.description('時間数'),
                        v.metadata({ examples: [0] }),
                      ),
                    }),
                  ),
                  v.description('使用日数・時間数'),
                ),
                left: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                    v.minValue(0),
                    v.maxValue(999999999.9999),
                  ),
                  v.description('残数'),
                  v.metadata({ examples: [1.5] }),
                ),
                num_days_and_hours_left: v.pipe(
                  v.partial(
                    v.object({
                      days: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description('日数'),
                        v.metadata({ examples: [1.5] }),
                      ),
                      hours: v.pipe(
                        v.pipe(
                          v.number(),
                          v.integer(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.description('時間数'),
                        v.metadata({ examples: [0] }),
                      ),
                    }),
                  ),
                  v.description('残日数・時間数'),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonth: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        year: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
          v.metadata({ examples: [2021] }),
        ),
        month: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12)),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(ApiV1EmployeesAttendanceTagSummariesControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonth: t.procedure
    .input(
      v.object({
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        year: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
          v.metadata({ examples: [2021] }),
        ),
        month: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12)),
          v.metadata({ examples: [1] }),
        ),
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('事業所ID'),
          v.metadata({ examples: [1] }),
        ),
        employee_attendance_tag_summaries: v.optional(
          v.pipe(
            v.array(ApiV1EmployeesAttendanceTagSummaryUpdateRequestSerializerSchema),
            v.description('更新対象の勤怠タグサマリのリスト'),
          ),
        ),
        employee_attendance_mins_tag_summaries: v.optional(
          v.pipe(
            v.array(ApiV1EmployeesAttendanceMinsTagSummaryUpdateRequestSerializerSchema),
            v.description('更新対象の時間数タグサマリのリスト'),
          ),
        ),
      }),
    )
    .output(ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdAttendanceTags: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .output(ApiV1EmployeesAttendanceTagsControllerIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdAttendanceTagsDate: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      }),
    )
    .output(ApiV1EmployeesAttendanceTagsControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdAttendanceTagsDate: t.procedure
    .input(
      v.object({
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('事業所ID'),
          v.metadata({ examples: [1] }),
        ),
        employee_attendance_tags: v.optional(
          v.pipe(
            v.array(ApiV1EmployeesAttendanceTagUpdateRequestSerializerSchema),
            v.description('更新対象の勤怠タグのリスト'),
          ),
        ),
        employee_attendance_mins_tags: v.optional(
          v.pipe(
            v.array(ApiV1EmployeesAttendanceMinsTagUpdateRequestSerializerSchema),
            v.description('更新対象の勤怠時間数タグのリスト'),
          ),
        ),
      }),
    )
    .output(ApiV1EmployeesAttendanceTagsControllerUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SalariesEmployeePayrollStatements: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        year: v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
        month: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12)),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      }),
    )
    .output(ApiV1SalariesEmployeePayrollStatementsControllerIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SalariesEmployeePayrollStatementsEmployeeId: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        year: v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
        month: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12)),
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .output(ApiV1SalariesEmployeePayrollStatementsControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SalariesEmployeePayrollStatementsEmployeeIdRemark: t.procedure
    .input(
      v.object({
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
          v.description('事業所ID'),
          v.metadata({ examples: [1] }),
        ),
        year: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
          v.description('更新対象の年'),
          v.metadata({ examples: [2024] }),
        ),
        month: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12)),
          v.description('更新対象の月'),
          v.metadata({ examples: [10] }),
        ),
        remark: v.object({
          body: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description('備考本文（500 文字以内）'),
            v.metadata({ examples: ['備考の本文'] }),
          ),
        }),
      }),
    )
    .output(
      v.object({
        employee_payroll_statement_remark: v.object({
          id: v.pipe(v.pipe(v.number(), v.integer()), v.description('給与明細備考ID')),
          employee_payroll_statement_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('給与明細ID'),
          ),
          body: v.pipe(v.string(), v.description('備考本文')),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BonusesEmployeePayrollStatements: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        year: v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
        month: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12)),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [50] }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.metadata({ examples: [0] }),
          ),
        ),
      }),
    )
    .output(ApiV1BonusesEmployeePayrollStatementsIndexSerializerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BonusesEmployeePayrollStatementsEmployeeId: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        year: v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
        month: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12)),
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .output(ApiV1BonusesEmployeePayrollStatementsControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeeGroupMemberships: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        base_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
        with_no_payroll_calculation: v.optional(v.boolean(), false),
        employee_ids: v.optional(v.pipe(v.string(), v.maxCodePoints(8192))),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [50] }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.metadata({ examples: [0] }),
          ),
        ),
      }),
    )
    .output(ApiV1EmployeeGroupMembershipsIndexSerializerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdGroupMemberships: t.procedure
    .input(
      v.object({
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        base_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [50] }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.metadata({ examples: [0] }),
          ),
        ),
      }),
    )
    .output(ApiV1EmployeesGroupMembershipsIndexSerializerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Groups: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .output(ApiV1GroupsIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Groups: t.procedure
    .input(ApiV1GroupCreateRequestSchema)
    .output(ApiV1GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1GroupsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('作成対象事業所ID（必須）'),
          v.metadata({ examples: [1] }),
        ),
        group: ApiV1GroupUpdateRequestParamsSchema,
      }),
    )
    .output(ApiV1GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1GroupsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Allowances: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        frequency: v.optional(
          v.picklist(['salary', 'salary_monthly', 'salary_this_month', 'bonus']),
        ),
        is_active: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      }),
    )
    .output(ApiV1AllowancesIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Allowances: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        allowance: ApiV1AllowanceCreateRequestSerializerSchema,
      }),
    )
    .output(ApiV1AllowanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AllowancesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .output(ApiV1AllowanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Deductions: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        frequency: v.optional(
          v.picklist(['salary', 'salary_monthly', 'salary_this_month', 'bonus']),
        ),
        is_active: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      }),
    )
    .output(ApiV1DeductionsIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Deductions: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        deduction: ApiV1DeductionCreateRequestSerializerSchema,
      }),
    )
    .output(ApiV1DeductionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DeductionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .output(ApiV1DeductionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Positions: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .output(ApiV1PositionIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Positions: t.procedure
    .input(ApiV1PositionRequestSchema)
    .output(ApiV1PositionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PositionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('作成対象事業所ID（必須）'),
          v.metadata({ examples: [1] }),
        ),
        position: ApiV1PositionRequestParamsSchema,
      }),
    )
    .output(ApiV1PositionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1PositionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsMonthlyAttendances: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        status: v.optional(
          v.pipe(
            v.picklist(['draft', 'in_progress', 'approved', 'feedback']),
            v.metadata({ examples: ['in_progress'] }),
          ),
        ),
        application_number: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        ),
        start_issue_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        ),
        end_issue_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        ),
        approver_id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        ),
        applicant_id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        ),
        start_target_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        ),
        end_target_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        ),
        passed_auto_check: v.optional(v.boolean()),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [50] }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.metadata({ examples: [0] }),
          ),
        ),
      }),
    )
    .output(ApiV1MonthlyAttendanceIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsMonthlyAttendances: t.procedure
    .input(ApiV1MonthlyAttendanceCreateRequestSchema)
    .output(ApiV1MonthlyAttendanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsMonthlyAttendancesId: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .output(ApiV1MonthlyAttendanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ApprovalRequestsMonthlyAttendancesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('事業所ID（必須）'),
          v.metadata({ examples: [1] }),
        ),
        approval_flow_route_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('申請経路ID（必須）'),
          v.metadata({ examples: [1] }),
        ),
        approver_id: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(2147483647),
            ),
            v.description('承認者のユーザーID'),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    )
    .output(ApiV1MonthlyAttendanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApprovalRequestsMonthlyAttendancesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsMonthlyAttendancesIdActions: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('事業所ID'),
          v.metadata({ examples: [1] }),
        ),
        approval_action: v.pipe(
          v.picklist(['approve', 'cancel', 'feedback', 'force_feedback']),
          v.description(
            '申請操作。（approve:承認、cancel:取り消し、feedback:差戻し、force_feedback:承認取り消し）',
          ),
          v.metadata({ examples: ['approve'] }),
        ),
        target_round: v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(2147483647),
            ),
          ),
          v.description(
            '対象round。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。取得APIレスポンス.current_roundを送信してください。',
          ),
          v.metadata({ examples: [1] }),
        ),
        target_step_id: v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(2147483647),
            ),
          ),
          v.description(
            '対象承認ステップID。取得APIレスポンス.current_step_idを送信してください。',
          ),
          v.metadata({ examples: [1] }),
        ),
        next_approver_id: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(2147483647),
              ),
            ),
            v.description('次のステップの承認者のユーザーID'),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    )
    .output(ApiV1MonthlyAttendanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsWorkTimes: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        status: v.optional(
          v.pipe(
            v.picklist(['draft', 'in_progress', 'approved', 'feedback']),
            v.metadata({ examples: ['in_progress'] }),
          ),
        ),
        application_number: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        ),
        start_issue_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        ),
        end_issue_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        ),
        approver_id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        ),
        applicant_id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        ),
        start_target_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        ),
        end_target_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        ),
        passed_auto_check: v.optional(v.boolean()),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [50] }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.metadata({ examples: [0] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        work_times: v.array(ApiV1WorkTimeIndexResponseParamsSchema),
        total_count: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(2147483647),
          ),
          v.description('合計件数'),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsWorkTimes: t.procedure
    .input(
      v.object({
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('事業所ID（必須）'),
          v.metadata({ examples: [1] }),
        ),
        target_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
          v.description('対象日（必須）'),
        ),
        clear_work_time: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'false: 勤務時間を修正する  \ntrue: 勤務時間を削除する\n\n勤務時間を削除する場合は以下のパラメータは指定しないでください。\n- work_records\n- lateness_mins\n- early_leaving_mins\n- break_records',
          ),
        ),
        work_records: v.optional(v.pipe(v.array(v.unknown()), v.description('勤務時間のリスト'))),
        lateness_mins: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('遅刻分の時間（分単位）'),
          ),
        ),
        early_leaving_mins: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('早退分の時間（分単位）'),
          ),
        ),
        break_records: v.optional(v.pipe(v.array(v.unknown()), v.description('休憩時間のリスト'))),
        comment: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('申請理由'),
            v.metadata({ examples: ['申請理由'] }),
          ),
        ),
        approval_flow_route_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('申請経路ID（必須）'),
          v.metadata({ examples: [1] }),
        ),
        approver_id: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(2147483647),
            ),
            v.description('承認者のユーザーID'),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    )
    .output(v.object({ work_time: ApiV1WorkTimeResponseParamsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsWorkTimesId: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .output(Paths1api1v11approvalRequests1workTimesPostResponses201ContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ApprovalRequestsWorkTimesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        body: Paths1api1v11approvalRequests1workTimesPostRequestBodyContentApplication1jsonSchema,
      }),
    )
    .output(Paths1api1v11approvalRequests1workTimesPostResponses201ContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApprovalRequestsWorkTimesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsWorkTimesIdActions: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('事業所ID'),
          v.metadata({ examples: [1] }),
        ),
        approval_action: v.pipe(
          v.picklist(['approve', 'cancel', 'feedback', 'force_feedback']),
          v.description(
            '申請操作。（approve:承認、cancel:取り消し、feedback:差戻し、force_feedback:承認取り消し）',
          ),
          v.metadata({ examples: ['approve'] }),
        ),
        target_round: v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(2147483647),
            ),
          ),
          v.description(
            '対象round。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。取得APIレスポンス.current_roundを送信してください。',
          ),
          v.metadata({ examples: [1] }),
        ),
        target_step_id: v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(2147483647),
            ),
          ),
          v.description(
            '対象承認ステップID。取得APIレスポンス.current_step_idを送信してください。',
          ),
          v.metadata({ examples: [1] }),
        ),
        next_approver_id: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(2147483647),
              ),
            ),
            v.description('次のステップの承認者のユーザーID'),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    )
    .output(Paths1api1v11approvalRequests1workTimesPostResponses201ContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsPaidHolidays: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        status: v.optional(
          v.pipe(
            v.picklist(['draft', 'in_progress', 'approved', 'feedback']),
            v.metadata({ examples: ['in_progress'] }),
          ),
        ),
        application_number: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        ),
        start_issue_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        ),
        end_issue_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        ),
        approver_id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        ),
        applicant_id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        ),
        start_target_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        ),
        end_target_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        ),
        passed_auto_check: v.optional(v.boolean()),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [50] }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.metadata({ examples: [0] }),
          ),
        ),
      }),
    )
    .output(ApiV1PaidHolidayIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsPaidHolidays: t.procedure
    .input(v.union([ApiV1PaidHolidayRequestSchema, LegacyApiV1PaidHolidayRequestSchema]))
    .output(ApiV1PaidHolidayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsPaidHolidaysId: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .output(ApiV1PaidHolidayResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ApprovalRequestsPaidHolidaysId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        body: v.union([ApiV1PaidHolidayRequestSchema, LegacyApiV1PaidHolidayRequestSchema]),
      }),
    )
    .output(ApiV1PaidHolidayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApprovalRequestsPaidHolidaysId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsPaidHolidaysIdActions: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('事業所ID'),
          v.metadata({ examples: [1] }),
        ),
        approval_action: v.pipe(
          v.picklist(['approve', 'cancel', 'feedback', 'force_feedback']),
          v.description(
            '申請操作。（approve:承認、cancel:取り消し、feedback:差戻し、force_feedback:承認取り消し）',
          ),
          v.metadata({ examples: ['approve'] }),
        ),
        target_round: v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(2147483647),
            ),
          ),
          v.description(
            '対象round。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。取得APIレスポンス.current_roundを送信してください。',
          ),
          v.metadata({ examples: [1] }),
        ),
        target_step_id: v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(2147483647),
            ),
          ),
          v.description(
            '対象承認ステップID。取得APIレスポンス.current_step_idを送信してください。',
          ),
          v.metadata({ examples: [1] }),
        ),
        next_approver_id: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(2147483647),
              ),
            ),
            v.description('次のステップの承認者のユーザーID'),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    )
    .output(ApiV1PaidHolidayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsSpecialHolidays: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        status: v.optional(
          v.pipe(
            v.picklist(['draft', 'in_progress', 'approved', 'feedback']),
            v.metadata({ examples: ['in_progress'] }),
          ),
        ),
        application_number: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        ),
        start_issue_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        ),
        end_issue_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        ),
        approver_id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        ),
        applicant_id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        ),
        start_target_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        ),
        end_target_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        ),
        passed_auto_check: v.optional(v.boolean()),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [50] }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.metadata({ examples: [0] }),
          ),
        ),
      }),
    )
    .output(ApiV1specialHolidayIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsSpecialHolidays: t.procedure
    .input(ApiV1specialHolidayRequestSchema)
    .output(ApiV1specialHolidayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsSpecialHolidaysId: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .output(ApiV1specialHolidayResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ApprovalRequestsSpecialHolidaysId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('事業所ID（必須）'),
          v.metadata({ examples: [1] }),
        ),
        target_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
          v.description('対象日（必須）'),
          v.metadata({ examples: ['2018-07-31'] }),
        ),
        special_holiday_setting_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('特別休暇設定ID（必須）'),
          v.metadata({ examples: [1] }),
        ),
        holiday_type: v.pipe(
          v.picklist(['full', 'half', 'morning', 'afternoon', 'hour']),
          v.description(
            '取得単位（必須）（full:全休、half:半休、morning:午前休、 afternoon:午後休、hour:時間休）',
          ),
          v.metadata({ examples: ['half'] }),
        ),
        start_at: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}?$/)),
            v.description('取得予定開始時間（条件付き必須）\n取得単位が半休、時間休の場合は必須'),
            v.metadata({ examples: ['12:00'] }),
          ),
        ),
        end_at: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}?$/)),
            v.description('取得予定終了時間（条件付き必須）\n取得単位が半休、時間休の場合は必須'),
            v.metadata({ examples: ['23:59'] }),
          ),
        ),
        comment: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('申請理由'),
            v.metadata({ examples: ['申請理由'] }),
          ),
        ),
        approval_flow_route_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('申請経路ID（必須）'),
          v.metadata({ examples: [1] }),
        ),
        approver_id: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(2147483647),
            ),
            v.description('承認者のユーザーID'),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    )
    .output(ApiV1specialHolidayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApprovalRequestsSpecialHolidaysId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsSpecialHolidaysIdActions: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('事業所ID'),
          v.metadata({ examples: [1] }),
        ),
        approval_action: v.pipe(
          v.picklist(['approve', 'cancel', 'feedback', 'force_feedback']),
          v.description(
            '申請操作。（approve:承認、cancel:取り消し、feedback:差戻し、force_feedback:承認取り消し）',
          ),
          v.metadata({ examples: ['approve'] }),
        ),
        target_round: v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(2147483647),
            ),
          ),
          v.description(
            '対象round。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。取得APIレスポンス.current_roundを送信してください。',
          ),
          v.metadata({ examples: [1] }),
        ),
        target_step_id: v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(2147483647),
            ),
          ),
          v.description(
            '対象承認ステップID。取得APIレスポンス.current_step_idを送信してください。',
          ),
          v.metadata({ examples: [1] }),
        ),
        next_approver_id: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(2147483647),
              ),
            ),
            v.description('次のステップの承認者のユーザーID'),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    )
    .output(ApiV1specialHolidayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsOvertimeWorks: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        status: v.optional(
          v.pipe(
            v.picklist(['draft', 'in_progress', 'approved', 'feedback']),
            v.metadata({ examples: ['in_progress'] }),
          ),
        ),
        application_number: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        ),
        start_issue_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        ),
        end_issue_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        ),
        approver_id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        ),
        applicant_id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        ),
        start_target_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        ),
        end_target_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        ),
        passed_auto_check: v.optional(v.boolean()),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [50] }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.metadata({ examples: [0] }),
          ),
        ),
      }),
    )
    .output(ApiV1OvertimeWorkIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsOvertimeWorks: t.procedure
    .input(ApiV1OvertimeWorkRequestSchema)
    .output(ApiV1OvertimeWorkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsOvertimeWorksId: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .output(ApiV1OvertimeWorkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ApprovalRequestsOvertimeWorksId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('事業所ID（必須）'),
          v.metadata({ examples: [1] }),
        ),
        target_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
          v.description('対象日（必須）'),
        ),
        start_at: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
            v.description('取得予定開始時間'),
            v.metadata({ examples: ['12:00'] }),
          ),
        ),
        end_at: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
            v.description('取得予定終了時間'),
            v.metadata({ examples: ['23:59'] }),
          ),
        ),
        early_work_start_at: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))),
            v.description(
              '実績反映ありの早出申請の開始予定時刻  \n実績反映ありの早出申請する場合は必須',
            ),
            v.metadata({ examples: ['12:00'] }),
          ),
        ),
        early_work_end_at: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))),
            v.description(
              '実績反映ありの早出申請の終了予定時刻  \n実績反映ありの早出申請する場合は必須',
            ),
            v.metadata({ examples: ['23:59'] }),
          ),
        ),
        overtime_work_start_at: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))),
            v.description(
              '実績反映ありの残業申請の開始予定時刻  \n実績反映ありの残業申請する場合は必須',
            ),
            v.metadata({ examples: ['12:00'] }),
          ),
        ),
        overtime_work_end_at: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/))),
            v.description(
              '実績反映ありの残業申請の終了予定時刻  \n実績反映ありの残業申請する場合は必須',
            ),
            v.metadata({ examples: ['23:59'] }),
          ),
        ),
        comment: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('申請理由'),
            v.metadata({ examples: ['申請理由'] }),
          ),
        ),
        approval_flow_route_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('申請経路ID（必須）'),
          v.metadata({ examples: [1] }),
        ),
        approver_id: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(2147483647),
            ),
            v.description('承認者のユーザーID'),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    )
    .output(ApiV1OvertimeWorkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApprovalRequestsOvertimeWorksId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsOvertimeWorksIdActions: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('事業所ID'),
          v.metadata({ examples: [1] }),
        ),
        approval_action: v.pipe(
          v.picklist(['approve', 'cancel', 'feedback', 'force_feedback']),
          v.description(
            '申請操作。（approve:承認、cancel:取り消し、feedback:差戻し、force_feedback:承認取り消し）',
          ),
          v.metadata({ examples: ['approve'] }),
        ),
        target_round: v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(2147483647),
            ),
          ),
          v.description(
            '対象round。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。取得APIレスポンス.current_roundを送信してください。',
          ),
          v.metadata({ examples: [1] }),
        ),
        target_step_id: v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(2147483647),
            ),
          ),
          v.description(
            '対象承認ステップID。取得APIレスポンス.current_step_idを送信してください。',
          ),
          v.metadata({ examples: [1] }),
        ),
        next_approver_id: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(2147483647),
              ),
            ),
            v.description('次のステップの承認者のユーザーID'),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    )
    .output(ApiV1OvertimeWorkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsOvertimeWorksSetting: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        date: v.string(),
      }),
    )
    .output(
      v.object({
        start_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('所定出勤時刻'),
            v.metadata({ examples: ['12:00'] }),
          ),
        ),
        end_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('所定退勤時刻'),
            v.metadata({ examples: ['23:59'] }),
          ),
        ),
        should_reflect_in_work_record: v.pipe(
          v.boolean(),
          v.description('勤務カレンダーに反映するかどうか'),
          v.metadata({ examples: [true] }),
        ),
        early_work_mins_unit: v.optional(
          v.pipe(
            v.array(
              v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [[0, 15, 30, 45]] })),
            ),
            v.description('早出に指定できる分の単位'),
          ),
        ),
        overtime_work_mins_unit: v.optional(
          v.pipe(
            v.array(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [[0, 30]] }))),
            v.description('残業に指定できる分の単位'),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalFlowRoutes: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        included_user_id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        ),
        usage: v.optional(v.picklist(['AttendanceWorkflow', 'PersonalDataWorkflow'])),
      }),
    )
    .output(ApiV1ApprovalFlowRoutesIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalFlowRoutesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .output(ApiV1ApprovalFlowRouteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1YearendAdjustmentsYearEmployees: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        year: v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      }),
    )
    .output(ApiV1EmployeeYearendAdjustmentControllerIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1YearendAdjustmentsYearEmployeesEmployeeId: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        year: v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .output(ApiV1EmployeeYearendAdjustmentControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1YearendAdjustmentsYearEmployeesEmployeeId: t.procedure
    .input(
      v.object({
        year: v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('更新対象事業所ID（必須）'),
          v.metadata({ examples: [1] }),
        ),
        employee: ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1YearendAdjustmentsYearPayrollAndBonusEmployeeId: t.procedure
    .input(
      v.object({
        year: v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('更新対象事業所ID（必須）'),
          v.metadata({ examples: [1] }),
        ),
        payroll_and_bonus:
          ApiV1EmployeeYearendAdjustmentPayrollAndBonusUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1YearendAdjustmentsYearDependentsEmployeeId: t.procedure
    .input(
      v.object({
        year: v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('更新対象事業所ID（必須）'),
          v.metadata({ examples: [1] }),
        ),
        dependents: v.pipe(
          v.array(ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializerSchema),
          v.description('家族情報'),
        ),
      }),
    )
    .output(ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1YearendAdjustmentsYearPreviousJobsEmployeeId: t.procedure
    .input(
      v.object({
        year: v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('更新対象事業所ID（必須）'),
          v.metadata({ examples: [1] }),
        ),
        previous_job: ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1YearendAdjustmentsYearPreviousJobsEmployeeId: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        year: v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1YearendAdjustmentsYearInsurancesEmployeeId: t.procedure
    .input(
      v.object({
        year: v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('更新対象事業所ID（必須）'),
          v.metadata({ examples: [1] }),
        ),
        insurance: ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1YearendAdjustmentsYearInsurancesEmployeeIdId: t.procedure
    .input(
      v.object({
        year: v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('更新対象事業所ID（必須）'),
          v.metadata({ examples: [1] }),
        ),
        insurance: ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1YearendAdjustmentsYearInsurancesEmployeeIdId: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        year: v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1YearendAdjustmentsYearHousingLoanDeductionsEmployeeId: t.procedure
    .input(
      v.object({
        year: v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('更新対象事業所ID（必須）'),
          v.metadata({ examples: [1] }),
        ),
        housing_loan_deduction: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(999999999),
          ),
          v.description('住宅借入金等特別控除（必須）'),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          housing_loan_deduction: v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(999999999),
            ),
            v.description('住宅借入金等特別控除'),
            v.metadata({ examples: [1] }),
          ),
          housing_loans: v.pipe(
            v.array(ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema),
            v.description('住宅ローン'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1YearendAdjustmentsYearHousingLoansEmployeeId: t.procedure
    .input(
      v.object({
        year: v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('更新対象事業所ID（必須）'),
          v.metadata({ examples: [1] }),
        ),
        housing_loan: ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1YearendAdjustmentsYearHousingLoansEmployeeIdId: t.procedure
    .input(
      v.object({
        year: v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        company_id: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('更新対象事業所ID（必須）'),
          v.metadata({ examples: [1] }),
        ),
        housing_loan: ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1YearendAdjustmentsYearHousingLoansEmployeeIdId: t.procedure
    .input(
      v.object({
        company_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        year: v.pipe(v.number(), v.integer(), v.minValue(2000), v.maxValue(2100)),
        employee_id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
        id: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
