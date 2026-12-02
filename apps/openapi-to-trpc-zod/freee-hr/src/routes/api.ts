import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        limit: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [50] })
          .exactOptional(),
        offset: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ examples: [0] })
          .exactOptional(),
        company_id: z.int().min(1).max(2147483647),
        with_no_payroll_calculation: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(ApiV1CompaniesEmployeeSerializerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Employees: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        year: z.int().min(2000).max(2100),
        month: z.int().min(1).max(12),
        limit: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [50] })
          .exactOptional(),
        offset: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ examples: [0] })
          .exactOptional(),
        with_no_payroll_calculation: z.boolean().default(false).exactOptional(),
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
      z.object({
        company_id: z.int().min(1).max(2147483647),
        year: z.int().min(2000).max(2100),
        month: z.int().min(1).max(12),
        id: z.int().min(1).max(2147483647),
      }),
    )
    .output(ApiV1EmployeesControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesId: t.procedure
    .input(
      z.object({
        id: z.int().min(1).max(2147483647),
        company_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '更新対象事業所ID（必須）', examples: [1] }),
        year: z
          .int32()
          .min(2000)
          .max(2100)
          .meta({
            description: '更新対象年\n- 給与計算対象の従業員情報の場合は必須になります。',
            examples: [2021],
          })
          .exactOptional(),
        month: z
          .int32()
          .min(1)
          .max(12)
          .meta({
            description:
              '更新対象月\n- 給与計算対象の従業員情報の場合は必須になります。\n- 締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。\n- 翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。',
            examples: [1],
          })
          .exactOptional(),
        employee: ApiV1EmployeeUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeesControllerUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1EmployeesId: t.procedure
    .input(
      z.object({ id: z.int().min(1).max(2147483647), company_id: z.int().min(1).max(2147483647) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdProfileRule: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        year: z.int().min(2000).max(2100),
        month: z.int().min(1).max(12),
        employee_id: z.int().min(1).max(2147483647),
      }),
    )
    .output(ApiV1EmployeesProfileRulesControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdProfileRule: t.procedure
    .input(
      z.object({
        employee_id: z.int().min(1).max(2147483647),
        company_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '更新対象事業所ID（必須）' }),
        year: z
          .int32()
          .min(2000)
          .max(2100)
          .meta({ description: '更新対象年（必須）', examples: [2021] }),
        month: z
          .int32()
          .min(1)
          .max(12)
          .meta({
            description:
              '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
            examples: [1],
          }),
        employee_profile_rule: ApiV1EmployeesProfileRuleUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeesProfileRulesControllerUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdHealthInsuranceRule: t.procedure
    .input(
      z.object({
        company_id: z
          .int()
          .min(1)
          .max(2147483647)
          .meta({ examples: [1] }),
        year: z
          .int()
          .min(2000)
          .max(2100)
          .meta({ examples: [2021] }),
        month: z
          .int()
          .min(1)
          .max(12)
          .meta({ examples: [1] }),
        employee_id: z
          .int()
          .min(1)
          .max(2147483647)
          .meta({ examples: [1] }),
      }),
    )
    .output(ApiV1EmployeesHealthInsuranceRulesControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdHealthInsuranceRule: t.procedure
    .input(
      z.object({
        employee_id: z
          .int()
          .min(1)
          .max(2147483647)
          .meta({ examples: [1] }),
        company_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '更新対象事業所ID（必須）', examples: [1] }),
        year: z
          .int32()
          .min(2000)
          .max(2100)
          .meta({ description: '更新対象年（必須）', examples: [2021] }),
        month: z
          .int32()
          .min(1)
          .max(12)
          .meta({
            description:
              '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
            examples: [1],
          }),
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
      z.object({
        company_id: z.int().min(1).max(2147483647),
        year: z.int().min(2000).max(2100),
        month: z.int().min(1).max(12),
        employee_id: z.int().min(1).max(2147483647),
      }),
    )
    .output(ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdWelfarePensionInsuranceRule: t.procedure
    .input(
      z.object({
        employee_id: z.int().min(1).max(2147483647),
        company_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '更新対象事業所ID（必須）' }),
        year: z
          .int32()
          .min(2000)
          .max(2100)
          .meta({ description: '更新対象年（必須）', examples: [2021] }),
        month: z
          .int32()
          .min(1)
          .max(12)
          .meta({
            description:
              '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
            examples: [1],
          }),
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
      z.object({
        company_id: z.int().min(1).max(2147483647),
        year: z.int().min(2000).max(2100),
        month: z.int().min(1).max(12),
        employee_id: z.int().min(1).max(2147483647),
      }),
    )
    .output(ApiV1EmployeesDependentRulesControllerIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdDependentRulesBulkUpdate: t.procedure
    .input(
      z.object({
        employee_id: z.int().min(1).max(2147483647),
        company_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '更新対象事業所ID（必須）' }),
        year: z
          .int32()
          .min(2000)
          .max(2100)
          .meta({ description: '更新対象年（必須）', examples: [2021] }),
        month: z
          .int32()
          .min(1)
          .max(12)
          .meta({
            description:
              '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
            examples: [1],
          }),
        employee_dependent_rules: z
          .array(ApiV1EmployeesDependentRuleUpdateRequestSerializerSchema)
          .meta({ description: '家族情報ルール' }),
      }),
    )
    .output(ApiV1EmployeesDependentRulesControllerBulkUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdBankAccountRule: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        year: z.int().min(2000).max(2100),
        month: z.int().min(1).max(12),
        employee_id: z.int().min(1).max(2147483647),
      }),
    )
    .output(ApiV1EmployeesBankAccountRulesControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdBankAccountRule: t.procedure
    .input(
      z.object({
        employee_id: z.int().min(1).max(2147483647),
        company_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '更新対象事業所ID（必須）' }),
        year: z
          .int32()
          .min(2000)
          .max(2100)
          .meta({ description: '更新対象年（必須）', examples: [2021] }),
        month: z
          .int32()
          .min(1)
          .max(12)
          .meta({
            description:
              '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
            examples: [1],
          }),
        employee_bank_account_rule: ApiV1EmployeesBankAccountRuleUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeesBankAccountRulesControllerUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdBasicPayRule: t.procedure
    .input(
      z.object({
        company_id: z
          .int()
          .min(1)
          .max(2147483647)
          .meta({ examples: [1] }),
        year: z
          .int()
          .min(2000)
          .max(2100)
          .meta({ examples: [2021] }),
        month: z
          .int()
          .min(1)
          .max(12)
          .meta({ examples: [1] }),
        employee_id: z
          .int()
          .min(1)
          .max(2147483647)
          .meta({ examples: [1] }),
      }),
    )
    .output(ApiV1EmployeesBasicPayRulesControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdBasicPayRule: t.procedure
    .input(
      z.object({
        employee_id: z
          .int()
          .min(1)
          .max(2147483647)
          .meta({ examples: [1] }),
        company_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '更新対象事業所ID（必須）', examples: [1] }),
        year: z
          .int32()
          .min(2000)
          .max(2100)
          .meta({ description: '更新対象年（必須）', examples: [2021] }),
        month: z
          .int32()
          .min(1)
          .max(12)
          .meta({
            description:
              '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
            examples: [1],
          }),
        employee_basic_pay_rule: ApiV1EmployeesBasicPayRuleUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeesBasicPayRulesControllerUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdAllowanceRules: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        year: z.int().min(2000).max(2100),
        month: z.int().min(1).max(12),
        employee_id: z.int().min(1).max(2147483647),
      }),
    )
    .output(
      z.object({ employee_allowance_rules: z.array(ApiV1EmployeesAllowanceRuleSerializerSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdAllowanceRules: t.procedure
    .input(
      z.object({
        employee_id: z.int().min(1).max(2147483647),
        company_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '事業所ID', examples: [1] }),
        year: z
          .int32()
          .min(2000)
          .max(2100)
          .meta({ description: '対象年', examples: [2024] }),
        month: z
          .int32()
          .min(1)
          .max(12)
          .meta({ description: '対象月', examples: [6] }),
        employee_allowance_rule: z.object({
          allowance_id: z
            .int32()
            .min(1)
            .max(2147483647)
            .meta({ description: '手当ID', examples: [1] }),
          amount: z
            .int32()
            .min(-99999999)
            .max(99999999)
            .meta({ description: '金額（数値のみ）', examples: [30000] }),
        }),
      }),
    )
    .output(
      z.object({
        employee_allowance_rule: ApiV1EmployeesAllowanceRuleSerializerSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1EmployeesEmployeeIdAllowanceRulesId: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        year: z.int().min(2000).max(2100),
        month: z.int().min(1).max(12),
        employee_id: z.int().min(1).max(2147483647),
        id: z.int().min(1).max(2147483647),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdDeductionRules: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        year: z.int().min(2000).max(2100),
        month: z.int().min(1).max(12),
        employee_id: z.int().min(1).max(2147483647),
      }),
    )
    .output(
      z.object({ employee_deduction_rules: z.array(ApiV1EmployeesDeductionRuleSerializerSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdDeductionRules: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        year: z.int().min(2000).max(2100),
        month: z.int().min(1).max(12),
        employee_id: z.int().min(1).max(2147483647),
        employee_deduction_rule: ApiV1EmployeesDeductionRuleUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeesDeductionRulesControllerUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1EmployeesEmployeeIdDeductionRulesId: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        year: z.int().min(2000).max(2100),
        month: z.int().min(1).max(12),
        employee_id: z.int().min(1).max(2147483647),
        id: z.int().min(1).max(2147483647),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdProfileCustomFields: t.procedure
    .input(
      z.object({
        company_id: z
          .int()
          .min(1)
          .max(2147483647)
          .meta({ examples: [1] }),
        year: z
          .int()
          .min(2000)
          .max(2100)
          .meta({ examples: [2021] }),
        month: z
          .int()
          .min(1)
          .max(12)
          .meta({ examples: [1] }),
        employee_id: z
          .int()
          .min(1)
          .max(2147483647)
          .meta({ examples: [1] }),
      }),
    )
    .output(ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdWorkRecordsDate: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        employee_id: z.int().min(1).max(2147483647),
        date: z.iso.date().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      }),
    )
    .output(
      z.union([
        ApiV1EmployeesWorkRecordSerializerSchema,
        LegacyApiV1EmployeesWorkRecordSerializerSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdWorkRecordsDate: t.procedure
    .input(
      z.object({
        employee_id: z.int().min(1).max(2147483647),
        date: z.iso.date().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        body: z.union([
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
      z.object({
        employee_id: z.int().min(1).max(2147483647),
        date: z.iso.date().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        company_id: z.int32().min(1).max(2147483647),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonth: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        work_records: z.boolean().exactOptional(),
        employee_id: z
          .int()
          .min(1)
          .max(2147483647)
          .meta({ examples: [1] }),
        year: z
          .int()
          .min(2000)
          .max(2100)
          .meta({ examples: [2021] }),
        month: z
          .int()
          .min(1)
          .max(12)
          .meta({ examples: [1] }),
      }),
    )
    .output(ApiV1EmployeesWorkRecordSummarySerializerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonth: t.procedure
    .input(
      z.object({
        employee_id: z
          .int()
          .min(1)
          .max(2147483647)
          .meta({ examples: [1] }),
        year: z
          .int()
          .min(2000)
          .max(2100)
          .meta({ examples: [2021] }),
        month: z
          .int()
          .min(1)
          .max(12)
          .meta({ examples: [1] }),
        company_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '事業所ID（必須）', examples: [1] }),
        work_days: z.float32().min(0).max(31).meta({ description: '総勤務日数' }).exactOptional(),
        work_days_on_weekdays: z
          .float32()
          .min(0)
          .max(31)
          .meta({ description: '所定労働日の勤務日数' })
          .exactOptional(),
        work_days_on_prescribed_holidays: z
          .float32()
          .min(0)
          .max(31)
          .meta({ description: '所定休日の勤務日数' })
          .exactOptional(),
        work_days_on_legal_holidays: z
          .float32()
          .min(0)
          .max(31)
          .meta({ description: '法定休日の勤務日数' })
          .exactOptional(),
        total_work_mins: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ description: '労働時間（分）' })
          .exactOptional(),
        total_normal_work_mins: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ description: '所定労働時間（分）' })
          .exactOptional(),
        total_excess_statutory_work_mins: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({
            description:
              '[deprecated] 給与計算に用いられる法定内残業時間（分） ※ 削除予定のため total_overtime_within_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
            deprecated: true,
          })
          .exactOptional(),
        total_overtime_within_statutory_work_mins: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ description: '給与計算に用いられる法定内残業時間（分）' })
          .exactOptional(),
        total_holiday_work_mins: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ description: '法定休日労働時間（分）' })
          .exactOptional(),
        total_latenight_work_mins: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ description: '深夜労働時間（分）' })
          .exactOptional(),
        total_actual_excess_statutory_work_mins: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({
            description:
              '[deprecated] 実労働時間ベースの法定内残業時間（分） ※ 削除予定のため total_actual_overtime_within_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
            deprecated: true,
          })
          .exactOptional(),
        total_actual_overtime_within_statutory_work_mins: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ description: '実労働時間ベースの法定内残業時間（分）' })
          .exactOptional(),
        total_overtime_work_mins: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({
            description:
              '[deprecated] 時間外労働時間（分） ※ 削除予定のため total_overtime_excess_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
            deprecated: true,
          })
          .exactOptional(),
        total_overtime_excess_statutory_work_mins: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ description: '時間外労働時間（分）' })
          .exactOptional(),
        total_prescribed_holiday_work_mins: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ description: '所定休日労働時間（分）' })
          .exactOptional(),
        num_absences: z.float32().min(0).max(31).meta({ description: '欠勤日数' }).exactOptional(),
        num_absences_for_deduction: z
          .float32()
          .min(0)
          .max(9999.999)
          .meta({
            description:
              '控除対象の欠勤日数\n\nフレックスタイム制の場合は、指定した値が反映されず無視されます。',
          })
          .exactOptional(),
        total_lateness_mins: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ description: '遅刻時間（分）' })
          .exactOptional(),
        total_lateness_mins_for_deduction: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({
            description:
              '控除対象の遅刻時間（分）\n\nフレックスタイム制と裁量労働制の場合は、指定した値が反映されず無視されます。',
          })
          .exactOptional(),
        total_early_leaving_mins: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ description: '早退時間（分）' })
          .exactOptional(),
        total_early_leaving_mins_for_deduction: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({
            description:
              '控除対象の早退時間（分）\n\nフレックスタイム制と裁量労働制の場合は、指定した値が反映されず無視されます。',
          })
          .exactOptional(),
        num_paid_holidays: z
          .float32()
          .min(0)
          .max(31)
          .meta({ description: '有給取得日数' })
          .exactOptional(),
        total_shortage_work_mins: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ description: '不足時間（分）（フレックスタイム制でのみ使用）' })
          .exactOptional(),
        total_deemed_paid_excess_statutory_work_mins: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({
            description:
              '[deprecated] みなし外の法定内残業時間（分）（裁量労働制でのみ使用） ※ 削除予定のため total_deemed_paid_overtime_within_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
            deprecated: true,
          })
          .exactOptional(),
        total_deemed_paid_overtime_within_statutory_work_mins: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ description: 'みなし外の法定内残業時間（分）（裁量労働制でのみ使用）' })
          .exactOptional(),
        total_deemed_paid_overtime_except_normal_work_mins: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ description: 'みなし外の時間外労働時間（分）（裁量労働制でのみ使用）' })
          .exactOptional(),
      }),
    )
    .output(ApiV1EmployeesWorkRecordSummarySerializerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdTimeClocks: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        from_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        to_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
        offset: z.int().min(0).max(2147483647).exactOptional(),
        employee_id: z.int().min(1).max(2147483647),
      }),
    )
    .output(ApiV1EmployeesTimeClocksControllerIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EmployeesEmployeeIdTimeClocks: t.procedure
    .input(
      z.object({
        employee_id: z.int().min(1).max(2147483647),
        company_id: z.int32().min(1).max(2147483647).meta({ description: '(required)' }),
        type: z
          .enum(['clock_in', 'break_begin', 'break_end', 'clock_out'])
          .meta({
            description:
              '打刻種別（required）[clock_in:出勤, break_begin:休憩開始, break_end:休憩終了, clock_out:退勤]の何れか',
          }),
        base_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .meta({
            description:
              '打刻日。打刻が日をまたぐ場合に、前日の日付を指定します。(YYYY-MM-DD)(例:2018-07-31)',
            examples: ['2018-07-31'],
          })
          .exactOptional(),
        datetime: z.iso
          .datetime({ offset: true })
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
          .meta({
            description: '打刻時刻。(YYYY-MM-DD&nbsp;HH:MM:SS)(例:2018-07-31&nbsp;08:00:00)',
            examples: ['2018-07-31 08:00:00'],
          })
          .exactOptional(),
      }),
    )
    .output(ApiV1EmployeesTimeClocksControllerCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdTimeClocksId: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        employee_id: z.int().min(1).max(2147483647),
        id: z.int().min(1).max(2147483647),
      }),
    )
    .output(ApiV1EmployeesTimeClocksControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdTimeClocksAvailableTypes: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        employee_id: z.int().min(1).max(2147483647),
      }),
    )
    .output(ApiV1EmployeesTimeClocksControllerAvailableTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdSpecialHolidays: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        employee_id: z
          .int()
          .min(1)
          .max(2147483647)
          .meta({ examples: [1] }),
        date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        start_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        end_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        employee_special_holidays: z
          .array(
            z.object({
              id: z
                .int32()
                .min(1)
                .max(2147483647)
                .meta({ description: '特別休暇付与ID', examples: [1] })
                .exactOptional(),
              company_id: z
                .int32()
                .min(1)
                .max(2147483647)
                .meta({ description: '事業所ID', examples: [1] })
                .exactOptional(),
              employee_id: z
                .int32()
                .min(1)
                .max(2147483647)
                .meta({ description: '従業員ID', examples: [1] })
                .exactOptional(),
              special_holiday_setting_id: z
                .int32()
                .min(1)
                .max(2147483647)
                .meta({ description: '特別休暇設定ID', examples: [1] })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: '特別休暇名称', examples: ['育休'] })
                .exactOptional(),
              type_name: z
                .string()
                .meta({ description: '特別休暇・休業休職種別名', examples: ['育児休業日'] })
                .exactOptional(),
              paid_type: z
                .enum(['paid', 'unpaid'])
                .meta({
                  description: '有給・無給区分（paid: 有給、unpaid: 無休）',
                  examples: ['paid'],
                })
                .exactOptional(),
              attendance_rate_calc_type: z
                .enum(['in_workdays', 'not_in_workdays', 'not_in_total_workdays'])
                .meta({
                  description:
                    '出勤率計算方法（in_workdays: 出勤日数に含める、not_in_workdays: 出勤日数に含めない、not_in_total_workdays: 全労働日に含めない）',
                  examples: ['in_workdays'],
                })
                .exactOptional(),
              usage_day: z
                .enum(['full', 'half', 'hour'])
                .meta({
                  description: '最小消化単位（full: 全休、half: 半休、hour: 時間休）',
                  examples: ['half'],
                })
                .exactOptional(),
              valid_date_from: z.iso
                .date()
                .meta({ description: '有効期間開始日(YYYY-MM-DD)(例:2023-01-01)' })
                .exactOptional(),
              valid_date_to: z.iso
                .date()
                .meta({ description: '有効期間終了日(YYYY-MM-DD)(例:2023-01-31)' })
                .exactOptional(),
              days: z
                .int32()
                .min(0)
                .max(2147483647)
                .meta({ description: '付与日数', examples: [2] })
                .exactOptional(),
              used: z
                .float32()
                .min(0)
                .max(999999999.9999)
                .meta({ description: '使用数', examples: [0.5] })
                .exactOptional(),
              num_days_and_hours_used: z
                .object({
                  days: z
                    .float32()
                    .meta({ description: '日数', examples: [0.5] })
                    .exactOptional(),
                  hours: z
                    .int32()
                    .meta({ description: '時間数', examples: [0] })
                    .exactOptional(),
                })
                .meta({ description: '使用日数・時間数' })
                .exactOptional(),
              left: z
                .float32()
                .min(0)
                .max(999999999.9999)
                .meta({ description: '残数', examples: [1.5] })
                .exactOptional(),
              num_days_and_hours_left: z
                .object({
                  days: z
                    .float32()
                    .meta({ description: '日数', examples: [1.5] })
                    .exactOptional(),
                  hours: z
                    .int32()
                    .meta({ description: '時間数', examples: [0] })
                    .exactOptional(),
                })
                .meta({ description: '残日数・時間数' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonth: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        employee_id: z.int().min(1).max(2147483647),
        year: z
          .int()
          .min(2000)
          .max(2100)
          .meta({ examples: [2021] }),
        month: z
          .int()
          .min(1)
          .max(12)
          .meta({ examples: [1] }),
      }),
    )
    .output(ApiV1EmployeesAttendanceTagSummariesControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonth: t.procedure
    .input(
      z.object({
        employee_id: z.int().min(1).max(2147483647),
        year: z
          .int()
          .min(2000)
          .max(2100)
          .meta({ examples: [2021] }),
        month: z
          .int()
          .min(1)
          .max(12)
          .meta({ examples: [1] }),
        company_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '事業所ID', examples: [1] }),
        employee_attendance_tag_summaries: z
          .array(ApiV1EmployeesAttendanceTagSummaryUpdateRequestSerializerSchema)
          .meta({ description: '更新対象の勤怠タグサマリのリスト' })
          .exactOptional(),
        employee_attendance_mins_tag_summaries: z
          .array(ApiV1EmployeesAttendanceMinsTagSummaryUpdateRequestSerializerSchema)
          .meta({ description: '更新対象の時間数タグサマリのリスト' })
          .exactOptional(),
      }),
    )
    .output(ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdAttendanceTags: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        employee_id: z.int().min(1).max(2147483647),
      }),
    )
    .output(ApiV1EmployeesAttendanceTagsControllerIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdAttendanceTagsDate: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        employee_id: z.int().min(1).max(2147483647),
        date: z.iso.date().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      }),
    )
    .output(ApiV1EmployeesAttendanceTagsControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdAttendanceTagsDate: t.procedure
    .input(
      z.object({
        employee_id: z.int().min(1).max(2147483647),
        date: z.iso.date().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        company_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '事業所ID', examples: [1] }),
        employee_attendance_tags: z
          .array(ApiV1EmployeesAttendanceTagUpdateRequestSerializerSchema)
          .meta({ description: '更新対象の勤怠タグのリスト' })
          .exactOptional(),
        employee_attendance_mins_tags: z
          .array(ApiV1EmployeesAttendanceMinsTagUpdateRequestSerializerSchema)
          .meta({ description: '更新対象の勤怠時間数タグのリスト' })
          .exactOptional(),
      }),
    )
    .output(ApiV1EmployeesAttendanceTagsControllerUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SalariesEmployeePayrollStatements: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        year: z.int().min(2000).max(2100),
        month: z.int().min(1).max(12),
        limit: z.int().min(1).max(100).exactOptional(),
        offset: z.int().min(0).max(2147483647).exactOptional(),
      }),
    )
    .output(ApiV1SalariesEmployeePayrollStatementsControllerIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SalariesEmployeePayrollStatementsEmployeeId: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        year: z.int().min(2000).max(2100),
        month: z.int().min(1).max(12),
        employee_id: z.int().min(1).max(2147483647),
      }),
    )
    .output(ApiV1SalariesEmployeePayrollStatementsControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SalariesEmployeePayrollStatementsEmployeeIdRemark: t.procedure
    .input(
      z.object({
        employee_id: z.int().min(1).max(2147483647),
        company_id: z
          .int()
          .min(1)
          .max(2147483647)
          .meta({ description: '事業所ID', examples: [1] }),
        year: z
          .int()
          .min(2000)
          .max(2100)
          .meta({ description: '更新対象の年', examples: [2024] }),
        month: z
          .int()
          .min(1)
          .max(12)
          .meta({ description: '更新対象の月', examples: [10] }),
        remark: z.object({
          body: z
            .string()
            .max(500)
            .meta({ description: '備考本文（500 文字以内）', examples: ['備考の本文'] }),
        }),
      }),
    )
    .output(
      z.object({
        employee_payroll_statement_remark: z.object({
          id: z.int().meta({ description: '給与明細備考ID' }),
          employee_payroll_statement_id: z.int().meta({ description: '給与明細ID' }),
          body: z.string().meta({ description: '備考本文' }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BonusesEmployeePayrollStatements: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        year: z.int().min(2000).max(2100),
        month: z.int().min(1).max(12),
        limit: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [50] })
          .exactOptional(),
        offset: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    )
    .output(ApiV1BonusesEmployeePayrollStatementsIndexSerializerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BonusesEmployeePayrollStatementsEmployeeId: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        year: z.int().min(2000).max(2100),
        month: z.int().min(1).max(12),
        employee_id: z.int().min(1).max(2147483647),
      }),
    )
    .output(ApiV1BonusesEmployeePayrollStatementsControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeeGroupMemberships: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        base_date: z.iso.date().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        with_no_payroll_calculation: z.boolean().default(false).exactOptional(),
        employee_ids: z.string().max(8192).exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [50] })
          .exactOptional(),
        offset: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    )
    .output(ApiV1EmployeeGroupMembershipsIndexSerializerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdGroupMemberships: t.procedure
    .input(
      z.object({
        employee_id: z.int().min(1).max(2147483647),
        company_id: z.int().min(1).max(2147483647),
        base_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [50] })
          .exactOptional(),
        offset: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    )
    .output(ApiV1EmployeesGroupMembershipsIndexSerializerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Groups: t.procedure
    .input(z.object({ company_id: z.int().min(1).max(2147483647) }))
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
      z.object({
        id: z.int().min(1).max(2147483647),
        company_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '作成対象事業所ID（必須）', examples: [1] }),
        group: ApiV1GroupUpdateRequestParamsSchema,
      }),
    )
    .output(ApiV1GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1GroupsId: t.procedure
    .input(
      z.object({ id: z.int().min(1).max(2147483647), company_id: z.int().min(1).max(2147483647) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Allowances: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        frequency: z
          .enum(['salary', 'salary_monthly', 'salary_this_month', 'bonus'])
          .exactOptional(),
        is_active: z.boolean().exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
        offset: z.int().min(0).max(2147483647).exactOptional(),
      }),
    )
    .output(ApiV1AllowancesIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Allowances: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        allowance: ApiV1AllowanceCreateRequestSerializerSchema,
      }),
    )
    .output(ApiV1AllowanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AllowancesId: t.procedure
    .input(
      z.object({ id: z.int().min(1).max(2147483647), company_id: z.int().min(1).max(2147483647) }),
    )
    .output(ApiV1AllowanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Deductions: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        frequency: z
          .enum(['salary', 'salary_monthly', 'salary_this_month', 'bonus'])
          .exactOptional(),
        is_active: z.boolean().exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
        offset: z.int().min(0).max(2147483647).exactOptional(),
      }),
    )
    .output(ApiV1DeductionsIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Deductions: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        deduction: ApiV1DeductionCreateRequestSerializerSchema,
      }),
    )
    .output(ApiV1DeductionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DeductionsId: t.procedure
    .input(
      z.object({ id: z.int().min(1).max(2147483647), company_id: z.int().min(1).max(2147483647) }),
    )
    .output(ApiV1DeductionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Positions: t.procedure
    .input(z.object({ company_id: z.int().min(1).max(2147483647) }))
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
      z.object({
        id: z.int().min(1).max(2147483647),
        company_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '作成対象事業所ID（必須）', examples: [1] }),
        position: ApiV1PositionRequestParamsSchema,
      }),
    )
    .output(ApiV1PositionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1PositionsId: t.procedure
    .input(
      z.object({ id: z.int().min(1).max(2147483647), company_id: z.int().min(1).max(2147483647) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsMonthlyAttendances: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        status: z
          .enum(['draft', 'in_progress', 'approved', 'feedback'])
          .meta({ examples: ['in_progress'] })
          .exactOptional(),
        application_number: z.int().min(1).max(2147483647).exactOptional(),
        start_issue_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        end_issue_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        approver_id: z.int().min(1).max(2147483647).exactOptional(),
        applicant_id: z.int().min(1).max(2147483647).exactOptional(),
        start_target_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        end_target_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        passed_auto_check: z.boolean().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [50] })
          .exactOptional(),
        offset: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ examples: [0] })
          .exactOptional(),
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
      z.object({ company_id: z.int().min(1).max(2147483647), id: z.int().min(1).max(2147483647) }),
    )
    .output(ApiV1MonthlyAttendanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ApprovalRequestsMonthlyAttendancesId: t.procedure
    .input(
      z.object({
        id: z.int().min(1).max(2147483647),
        company_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '事業所ID（必須）', examples: [1] }),
        approval_flow_route_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '申請経路ID（必須）', examples: [1] }),
        approver_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '承認者のユーザーID', examples: [1] })
          .exactOptional(),
      }),
    )
    .output(ApiV1MonthlyAttendanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApprovalRequestsMonthlyAttendancesId: t.procedure
    .input(
      z.object({ id: z.int().min(1).max(2147483647), company_id: z.int().min(1).max(2147483647) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsMonthlyAttendancesIdActions: t.procedure
    .input(
      z.object({
        id: z.int().min(1).max(2147483647),
        company_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '事業所ID', examples: [1] }),
        approval_action: z
          .enum(['approve', 'cancel', 'feedback', 'force_feedback'])
          .meta({
            description:
              '申請操作。（approve:承認、cancel:取り消し、feedback:差戻し、force_feedback:承認取り消し）',
            examples: ['approve'],
          }),
        target_round: z
          .int32()
          .min(1)
          .max(2147483647)
          .nullable()
          .meta({
            description:
              '対象round。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。取得APIレスポンス.current_roundを送信してください。',
            examples: [1],
          }),
        target_step_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .nullable()
          .meta({
            description:
              '対象承認ステップID。取得APIレスポンス.current_step_idを送信してください。',
            examples: [1],
          }),
        next_approver_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .nullable()
          .meta({ description: '次のステップの承認者のユーザーID', examples: [1] })
          .exactOptional(),
      }),
    )
    .output(ApiV1MonthlyAttendanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsWorkTimes: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        status: z
          .enum(['draft', 'in_progress', 'approved', 'feedback'])
          .meta({ examples: ['in_progress'] })
          .exactOptional(),
        application_number: z.int().min(1).max(2147483647).exactOptional(),
        start_issue_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        end_issue_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        approver_id: z.int().min(1).max(2147483647).exactOptional(),
        applicant_id: z.int().min(1).max(2147483647).exactOptional(),
        start_target_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        end_target_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        passed_auto_check: z.boolean().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [50] })
          .exactOptional(),
        offset: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        work_times: z.array(ApiV1WorkTimeIndexResponseParamsSchema),
        total_count: z
          .int32()
          .min(0)
          .max(2147483647)
          .meta({ description: '合計件数', examples: [1] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsWorkTimes: t.procedure
    .input(
      z.object({
        company_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '事業所ID（必須）', examples: [1] }),
        target_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .meta({ description: '対象日（必須）' }),
        clear_work_time: z
          .boolean()
          .default(false)
          .meta({
            description:
              'false: 勤務時間を修正する  \ntrue: 勤務時間を削除する\n\n勤務時間を削除する場合は以下のパラメータは指定しないでください。\n- work_records\n- lateness_mins\n- early_leaving_mins\n- break_records',
          })
          .exactOptional(),
        work_records: z
          .array(z.unknown())
          .meta({ description: '勤務時間のリスト' })
          .exactOptional(),
        lateness_mins: z.int32().meta({ description: '遅刻分の時間（分単位）' }).exactOptional(),
        early_leaving_mins: z
          .int32()
          .meta({ description: '早退分の時間（分単位）' })
          .exactOptional(),
        break_records: z
          .array(z.unknown())
          .meta({ description: '休憩時間のリスト' })
          .exactOptional(),
        comment: z
          .string()
          .max(255)
          .meta({ description: '申請理由', examples: ['申請理由'] })
          .exactOptional(),
        approval_flow_route_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '申請経路ID（必須）', examples: [1] }),
        approver_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '承認者のユーザーID', examples: [1] })
          .exactOptional(),
      }),
    )
    .output(z.object({ work_time: ApiV1WorkTimeResponseParamsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsWorkTimesId: t.procedure
    .input(
      z.object({ company_id: z.int().min(1).max(2147483647), id: z.int().min(1).max(2147483647) }),
    )
    .output(Paths1api1v11approvalRequests1workTimesPostResponses201ContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ApprovalRequestsWorkTimesId: t.procedure
    .input(
      z.object({
        id: z.int().min(1).max(2147483647),
        body: Paths1api1v11approvalRequests1workTimesPostRequestBodyContentApplication1jsonSchema,
      }),
    )
    .output(Paths1api1v11approvalRequests1workTimesPostResponses201ContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApprovalRequestsWorkTimesId: t.procedure
    .input(
      z.object({ id: z.int().min(1).max(2147483647), company_id: z.int().min(1).max(2147483647) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsWorkTimesIdActions: t.procedure
    .input(
      z.object({
        id: z.int().min(1).max(2147483647),
        company_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '事業所ID', examples: [1] }),
        approval_action: z
          .enum(['approve', 'cancel', 'feedback', 'force_feedback'])
          .meta({
            description:
              '申請操作。（approve:承認、cancel:取り消し、feedback:差戻し、force_feedback:承認取り消し）',
            examples: ['approve'],
          }),
        target_round: z
          .int32()
          .min(1)
          .max(2147483647)
          .nullable()
          .meta({
            description:
              '対象round。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。取得APIレスポンス.current_roundを送信してください。',
            examples: [1],
          }),
        target_step_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .nullable()
          .meta({
            description:
              '対象承認ステップID。取得APIレスポンス.current_step_idを送信してください。',
            examples: [1],
          }),
        next_approver_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .nullable()
          .meta({ description: '次のステップの承認者のユーザーID', examples: [1] })
          .exactOptional(),
      }),
    )
    .output(Paths1api1v11approvalRequests1workTimesPostResponses201ContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsPaidHolidays: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        status: z
          .enum(['draft', 'in_progress', 'approved', 'feedback'])
          .meta({ examples: ['in_progress'] })
          .exactOptional(),
        application_number: z.int().min(1).max(2147483647).exactOptional(),
        start_issue_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        end_issue_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        approver_id: z.int().min(1).max(2147483647).exactOptional(),
        applicant_id: z.int().min(1).max(2147483647).exactOptional(),
        start_target_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        end_target_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        passed_auto_check: z.boolean().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [50] })
          .exactOptional(),
        offset: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    )
    .output(ApiV1PaidHolidayIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsPaidHolidays: t.procedure
    .input(z.union([ApiV1PaidHolidayRequestSchema, LegacyApiV1PaidHolidayRequestSchema]))
    .output(ApiV1PaidHolidayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsPaidHolidaysId: t.procedure
    .input(
      z.object({ company_id: z.int().min(1).max(2147483647), id: z.int().min(1).max(2147483647) }),
    )
    .output(ApiV1PaidHolidayResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ApprovalRequestsPaidHolidaysId: t.procedure
    .input(
      z.object({
        id: z.int().min(1).max(2147483647),
        body: z.union([ApiV1PaidHolidayRequestSchema, LegacyApiV1PaidHolidayRequestSchema]),
      }),
    )
    .output(ApiV1PaidHolidayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApprovalRequestsPaidHolidaysId: t.procedure
    .input(
      z.object({ id: z.int().min(1).max(2147483647), company_id: z.int().min(1).max(2147483647) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsPaidHolidaysIdActions: t.procedure
    .input(
      z.object({
        id: z.int().min(1).max(2147483647),
        company_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '事業所ID', examples: [1] }),
        approval_action: z
          .enum(['approve', 'cancel', 'feedback', 'force_feedback'])
          .meta({
            description:
              '申請操作。（approve:承認、cancel:取り消し、feedback:差戻し、force_feedback:承認取り消し）',
            examples: ['approve'],
          }),
        target_round: z
          .int32()
          .min(1)
          .max(2147483647)
          .nullable()
          .meta({
            description:
              '対象round。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。取得APIレスポンス.current_roundを送信してください。',
            examples: [1],
          }),
        target_step_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .nullable()
          .meta({
            description:
              '対象承認ステップID。取得APIレスポンス.current_step_idを送信してください。',
            examples: [1],
          }),
        next_approver_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .nullable()
          .meta({ description: '次のステップの承認者のユーザーID', examples: [1] })
          .exactOptional(),
      }),
    )
    .output(ApiV1PaidHolidayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsSpecialHolidays: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        status: z
          .enum(['draft', 'in_progress', 'approved', 'feedback'])
          .meta({ examples: ['in_progress'] })
          .exactOptional(),
        application_number: z.int().min(1).max(2147483647).exactOptional(),
        start_issue_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        end_issue_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        approver_id: z.int().min(1).max(2147483647).exactOptional(),
        applicant_id: z.int().min(1).max(2147483647).exactOptional(),
        start_target_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        end_target_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        passed_auto_check: z.boolean().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [50] })
          .exactOptional(),
        offset: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ examples: [0] })
          .exactOptional(),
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
      z.object({ company_id: z.int().min(1).max(2147483647), id: z.int().min(1).max(2147483647) }),
    )
    .output(ApiV1specialHolidayResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ApprovalRequestsSpecialHolidaysId: t.procedure
    .input(
      z.object({
        id: z.int().min(1).max(2147483647),
        company_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '事業所ID（必須）', examples: [1] }),
        target_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .meta({ description: '対象日（必須）', examples: ['2018-07-31'] }),
        special_holiday_setting_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '特別休暇設定ID（必須）', examples: [1] }),
        holiday_type: z
          .enum(['full', 'half', 'morning', 'afternoon', 'hour'])
          .meta({
            description:
              '取得単位（必須）（full:全休、half:半休、morning:午前休、 afternoon:午後休、hour:時間休）',
            examples: ['half'],
          }),
        start_at: z
          .string()
          .regex(/^[0-9]{2}:[0-9]{2}?$/)
          .meta({
            description: '取得予定開始時間（条件付き必須）\n取得単位が半休、時間休の場合は必須',
            examples: ['12:00'],
          })
          .exactOptional(),
        end_at: z
          .string()
          .regex(/^[0-9]{2}:[0-9]{2}?$/)
          .meta({
            description: '取得予定終了時間（条件付き必須）\n取得単位が半休、時間休の場合は必須',
            examples: ['23:59'],
          })
          .exactOptional(),
        comment: z
          .string()
          .max(255)
          .meta({ description: '申請理由', examples: ['申請理由'] })
          .exactOptional(),
        approval_flow_route_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '申請経路ID（必須）', examples: [1] }),
        approver_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '承認者のユーザーID', examples: [1] })
          .exactOptional(),
      }),
    )
    .output(ApiV1specialHolidayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApprovalRequestsSpecialHolidaysId: t.procedure
    .input(
      z.object({ id: z.int().min(1).max(2147483647), company_id: z.int().min(1).max(2147483647) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsSpecialHolidaysIdActions: t.procedure
    .input(
      z.object({
        id: z.int().min(1).max(2147483647),
        company_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '事業所ID', examples: [1] }),
        approval_action: z
          .enum(['approve', 'cancel', 'feedback', 'force_feedback'])
          .meta({
            description:
              '申請操作。（approve:承認、cancel:取り消し、feedback:差戻し、force_feedback:承認取り消し）',
            examples: ['approve'],
          }),
        target_round: z
          .int32()
          .min(1)
          .max(2147483647)
          .nullable()
          .meta({
            description:
              '対象round。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。取得APIレスポンス.current_roundを送信してください。',
            examples: [1],
          }),
        target_step_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .nullable()
          .meta({
            description:
              '対象承認ステップID。取得APIレスポンス.current_step_idを送信してください。',
            examples: [1],
          }),
        next_approver_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .nullable()
          .meta({ description: '次のステップの承認者のユーザーID', examples: [1] })
          .exactOptional(),
      }),
    )
    .output(ApiV1specialHolidayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsOvertimeWorks: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        status: z
          .enum(['draft', 'in_progress', 'approved', 'feedback'])
          .meta({ examples: ['in_progress'] })
          .exactOptional(),
        application_number: z.int().min(1).max(2147483647).exactOptional(),
        start_issue_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        end_issue_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        approver_id: z.int().min(1).max(2147483647).exactOptional(),
        applicant_id: z.int().min(1).max(2147483647).exactOptional(),
        start_target_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        end_target_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        passed_auto_check: z.boolean().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [50] })
          .exactOptional(),
        offset: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ examples: [0] })
          .exactOptional(),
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
      z.object({ company_id: z.int().min(1).max(2147483647), id: z.int().min(1).max(2147483647) }),
    )
    .output(ApiV1OvertimeWorkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ApprovalRequestsOvertimeWorksId: t.procedure
    .input(
      z.object({
        id: z.int().min(1).max(2147483647),
        company_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '事業所ID（必須）', examples: [1] }),
        target_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .meta({ description: '対象日（必須）' }),
        start_at: z
          .string()
          .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
          .meta({ description: '取得予定開始時間', examples: ['12:00'] })
          .exactOptional(),
        end_at: z
          .string()
          .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
          .meta({ description: '取得予定終了時間', examples: ['23:59'] })
          .exactOptional(),
        early_work_start_at: z
          .string()
          .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
          .nullable()
          .meta({
            description:
              '実績反映ありの早出申請の開始予定時刻  \n実績反映ありの早出申請する場合は必須',
            examples: ['12:00'],
          })
          .exactOptional(),
        early_work_end_at: z
          .string()
          .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
          .nullable()
          .meta({
            description:
              '実績反映ありの早出申請の終了予定時刻  \n実績反映ありの早出申請する場合は必須',
            examples: ['23:59'],
          })
          .exactOptional(),
        overtime_work_start_at: z
          .string()
          .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
          .nullable()
          .meta({
            description:
              '実績反映ありの残業申請の開始予定時刻  \n実績反映ありの残業申請する場合は必須',
            examples: ['12:00'],
          })
          .exactOptional(),
        overtime_work_end_at: z
          .string()
          .regex(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
          .nullable()
          .meta({
            description:
              '実績反映ありの残業申請の終了予定時刻  \n実績反映ありの残業申請する場合は必須',
            examples: ['23:59'],
          })
          .exactOptional(),
        comment: z
          .string()
          .max(255)
          .meta({ description: '申請理由', examples: ['申請理由'] })
          .exactOptional(),
        approval_flow_route_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '申請経路ID（必須）', examples: [1] }),
        approver_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '承認者のユーザーID', examples: [1] })
          .exactOptional(),
      }),
    )
    .output(ApiV1OvertimeWorkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApprovalRequestsOvertimeWorksId: t.procedure
    .input(
      z.object({ id: z.int().min(1).max(2147483647), company_id: z.int().min(1).max(2147483647) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsOvertimeWorksIdActions: t.procedure
    .input(
      z.object({
        id: z.int().min(1).max(2147483647),
        company_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '事業所ID', examples: [1] }),
        approval_action: z
          .enum(['approve', 'cancel', 'feedback', 'force_feedback'])
          .meta({
            description:
              '申請操作。（approve:承認、cancel:取り消し、feedback:差戻し、force_feedback:承認取り消し）',
            examples: ['approve'],
          }),
        target_round: z
          .int32()
          .min(1)
          .max(2147483647)
          .nullable()
          .meta({
            description:
              '対象round。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。取得APIレスポンス.current_roundを送信してください。',
            examples: [1],
          }),
        target_step_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .nullable()
          .meta({
            description:
              '対象承認ステップID。取得APIレスポンス.current_step_idを送信してください。',
            examples: [1],
          }),
        next_approver_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .nullable()
          .meta({ description: '次のステップの承認者のユーザーID', examples: [1] })
          .exactOptional(),
      }),
    )
    .output(ApiV1OvertimeWorkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsOvertimeWorksSetting: t.procedure
    .input(z.object({ company_id: z.int().min(1).max(2147483647), date: z.string() }))
    .output(
      z.object({
        start_at: z.iso
          .datetime({ offset: true })
          .meta({ description: '所定出勤時刻', examples: ['12:00'] })
          .exactOptional(),
        end_at: z.iso
          .datetime({ offset: true })
          .meta({ description: '所定退勤時刻', examples: ['23:59'] })
          .exactOptional(),
        should_reflect_in_work_record: z
          .boolean()
          .meta({ description: '勤務カレンダーに反映するかどうか', examples: [true] }),
        early_work_mins_unit: z
          .array(z.int().meta({ examples: [[0, 15, 30, 45]] }))
          .meta({ description: '早出に指定できる分の単位' })
          .exactOptional(),
        overtime_work_mins_unit: z
          .array(z.int().meta({ examples: [[0, 30]] }))
          .meta({ description: '残業に指定できる分の単位' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalFlowRoutes: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        included_user_id: z.int().min(1).max(2147483647).exactOptional(),
        usage: z.enum(['AttendanceWorkflow', 'PersonalDataWorkflow']).exactOptional(),
      }),
    )
    .output(ApiV1ApprovalFlowRoutesIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalFlowRoutesId: t.procedure
    .input(
      z.object({ id: z.int().min(1).max(2147483647), company_id: z.int().min(1).max(2147483647) }),
    )
    .output(ApiV1ApprovalFlowRouteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1YearendAdjustmentsYearEmployees: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        year: z.int().min(2000).max(2100),
        limit: z.int().min(1).max(100).exactOptional(),
        offset: z.int().min(0).max(2147483647).exactOptional(),
      }),
    )
    .output(ApiV1EmployeeYearendAdjustmentControllerIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1YearendAdjustmentsYearEmployeesEmployeeId: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        year: z.int().min(2000).max(2100),
        employee_id: z.int().min(1).max(2147483647),
      }),
    )
    .output(ApiV1EmployeeYearendAdjustmentControllerShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1YearendAdjustmentsYearEmployeesEmployeeId: t.procedure
    .input(
      z.object({
        year: z.int().min(2000).max(2100),
        employee_id: z.int().min(1).max(2147483647),
        company_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '更新対象事業所ID（必須）', examples: [1] }),
        employee: ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1YearendAdjustmentsYearPayrollAndBonusEmployeeId: t.procedure
    .input(
      z.object({
        year: z.int().min(2000).max(2100),
        employee_id: z.int().min(1).max(2147483647),
        company_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '更新対象事業所ID（必須）', examples: [1] }),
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
      z.object({
        year: z.int().min(2000).max(2100),
        employee_id: z.int().min(1).max(2147483647),
        company_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '更新対象事業所ID（必須）', examples: [1] }),
        dependents: z
          .array(ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializerSchema)
          .meta({ description: '家族情報' }),
      }),
    )
    .output(ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1YearendAdjustmentsYearPreviousJobsEmployeeId: t.procedure
    .input(
      z.object({
        year: z.int().min(2000).max(2100),
        employee_id: z.int().min(1).max(2147483647),
        company_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '更新対象事業所ID（必須）', examples: [1] }),
        previous_job: ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1YearendAdjustmentsYearPreviousJobsEmployeeId: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        year: z.int().min(2000).max(2100),
        employee_id: z.int().min(1).max(2147483647),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1YearendAdjustmentsYearInsurancesEmployeeId: t.procedure
    .input(
      z.object({
        year: z.int().min(2000).max(2100),
        employee_id: z.int().min(1).max(2147483647),
        company_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '更新対象事業所ID（必須）', examples: [1] }),
        insurance: ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1YearendAdjustmentsYearInsurancesEmployeeIdId: t.procedure
    .input(
      z.object({
        year: z.int().min(2000).max(2100),
        employee_id: z.int().min(1).max(2147483647),
        id: z.int().min(1).max(2147483647),
        company_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '更新対象事業所ID（必須）', examples: [1] }),
        insurance: ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1YearendAdjustmentsYearInsurancesEmployeeIdId: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        year: z.int().min(2000).max(2100),
        employee_id: z.int().min(1).max(2147483647),
        id: z.int().min(1).max(2147483647),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1YearendAdjustmentsYearHousingLoanDeductionsEmployeeId: t.procedure
    .input(
      z.object({
        year: z.int().min(2000).max(2100),
        employee_id: z.int().min(1).max(2147483647),
        company_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '更新対象事業所ID（必須）', examples: [1] }),
        housing_loan_deduction: z
          .int32()
          .min(0)
          .max(999999999)
          .meta({ description: '住宅借入金等特別控除（必須）', examples: [1] }),
      }),
    )
    .output(
      z.object({
        housing_loan_deduction: z
          .int32()
          .min(0)
          .max(999999999)
          .meta({ description: '住宅借入金等特別控除', examples: [1] })
          .exactOptional(),
        housing_loans: z
          .array(ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema)
          .meta({ description: '住宅ローン' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1YearendAdjustmentsYearHousingLoansEmployeeId: t.procedure
    .input(
      z.object({
        year: z.int().min(2000).max(2100),
        employee_id: z.int().min(1).max(2147483647),
        company_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '更新対象事業所ID（必須）', examples: [1] }),
        housing_loan: ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1YearendAdjustmentsYearHousingLoansEmployeeIdId: t.procedure
    .input(
      z.object({
        year: z.int().min(2000).max(2100),
        employee_id: z.int().min(1).max(2147483647),
        id: z.int().min(1).max(2147483647),
        company_id: z
          .int32()
          .min(1)
          .max(2147483647)
          .meta({ description: '更新対象事業所ID（必須）', examples: [1] }),
        housing_loan: ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializerSchema,
      }),
    )
    .output(ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1YearendAdjustmentsYearHousingLoansEmployeeIdId: t.procedure
    .input(
      z.object({
        company_id: z.int().min(1).max(2147483647),
        year: z.int().min(2000).max(2100),
        employee_id: z.int().min(1).max(2147483647),
        id: z.int().min(1).max(2147483647),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
