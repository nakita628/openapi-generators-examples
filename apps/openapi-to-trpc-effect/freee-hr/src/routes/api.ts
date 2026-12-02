import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
  getApiV1UsersMe: t.procedure
    .output(Schema.toStandardSchemaV1(ApiV1UsersMeSerializerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompaniesCompanyIdEmployees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ jsonSchemaExamples: [0] }),
          ),
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          with_no_payroll_calculation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ApiV1CompaniesEmployeeSerializerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Employees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ),
          month: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ jsonSchemaExamples: [0] }),
          ),
          with_no_payroll_calculation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1EmployeesIndexSerializerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Employees: t.procedure
    .input(Schema.toStandardSchemaV1(ApiV1EmployeesControllerCreateBodySchema))
    .output(Schema.toStandardSchemaV1(ApiV1EmployeesControllerCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ),
          month: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ),
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1EmployeesControllerShowResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '更新対象事業所ID（必須）', jsonSchemaExamples: [1] }),
          year: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            ).annotate({
              description: '更新対象年\n- 給与計算対象の従業員情報の場合は必須になります。',
              jsonSchemaExamples: [2021],
            }),
          ),
          month: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(12),
            ).annotate({
              description:
                '更新対象月\n- 給与計算対象の従業員情報の場合は必須になります。\n- 締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。\n- 翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。',
              jsonSchemaExamples: [1],
            }),
          ),
          employee: ApiV1EmployeeUpdateRequestSerializerSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1EmployeesControllerUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1EmployeesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdProfileRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ),
          month: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1EmployeesProfileRulesControllerShowResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdProfileRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '更新対象事業所ID（必須）' }),
          year: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ).annotate({ description: '更新対象年（必須）', jsonSchemaExamples: [2021] }),
          month: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ).annotate({
            description:
              '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
            jsonSchemaExamples: [1],
          }),
          employee_profile_rule: ApiV1EmployeesProfileRuleUpdateRequestSerializerSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1EmployeesProfileRulesControllerUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdHealthInsuranceRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ jsonSchemaExamples: [1] }),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ).annotate({ jsonSchemaExamples: [2021] }),
          month: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ).annotate({ jsonSchemaExamples: [1] }),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(ApiV1EmployeesHealthInsuranceRulesControllerShowResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdHealthInsuranceRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ jsonSchemaExamples: [1] }),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '更新対象事業所ID（必須）', jsonSchemaExamples: [1] }),
          year: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ).annotate({ description: '更新対象年（必須）', jsonSchemaExamples: [2021] }),
          month: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ).annotate({
            description:
              '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
            jsonSchemaExamples: [1],
          }),
          employee_health_insurance_rule:
            ApiV1EmployeesHealthInsuranceRuleUpdateRequestSerializerSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(ApiV1EmployeesHealthInsuranceRulesControllerUpdateResponseSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdWelfarePensionInsuranceRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ),
          month: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdWelfarePensionInsuranceRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '更新対象事業所ID（必須）' }),
          year: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ).annotate({ description: '更新対象年（必須）', jsonSchemaExamples: [2021] }),
          month: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ).annotate({
            description:
              '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
            jsonSchemaExamples: [1],
          }),
          employee_welfare_pension_insurance_rule:
            ApiV1EmployeesWelfarePensionInsuranceRuleUpdateRequestSerializerSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateResponseSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdDependentRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ),
          month: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1EmployeesDependentRulesControllerIndexResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdDependentRulesBulkUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '更新対象事業所ID（必須）' }),
          year: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ).annotate({ description: '更新対象年（必須）', jsonSchemaExamples: [2021] }),
          month: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ).annotate({
            description:
              '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
            jsonSchemaExamples: [1],
          }),
          employee_dependent_rules: Schema.Array(
            ApiV1EmployeesDependentRuleUpdateRequestSerializerSchema,
          ).annotate({ description: '家族情報ルール' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(ApiV1EmployeesDependentRulesControllerBulkUpdateResponseSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdBankAccountRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ),
          month: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1EmployeesBankAccountRulesControllerShowResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdBankAccountRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '更新対象事業所ID（必須）' }),
          year: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ).annotate({ description: '更新対象年（必須）', jsonSchemaExamples: [2021] }),
          month: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ).annotate({
            description:
              '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます。<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
            jsonSchemaExamples: [1],
          }),
          employee_bank_account_rule: ApiV1EmployeesBankAccountRuleUpdateRequestSerializerSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1EmployeesBankAccountRulesControllerUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdBasicPayRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ jsonSchemaExamples: [1] }),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ).annotate({ jsonSchemaExamples: [2021] }),
          month: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ).annotate({ jsonSchemaExamples: [1] }),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1EmployeesBasicPayRulesControllerShowResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdBasicPayRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ jsonSchemaExamples: [1] }),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '更新対象事業所ID（必須）', jsonSchemaExamples: [1] }),
          year: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ).annotate({ description: '更新対象年（必須）', jsonSchemaExamples: [2021] }),
          month: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ).annotate({
            description:
              '更新対象月（必須）<br>\n締め日支払い日設定が翌月払いの従業員情報の場合は、 指定したmonth + 1の値が更新されます<br>\n翌月払いの従業員の2022/01の従業員情報を更新する場合は、year=2021,month=12を指定してください。<br>',
            jsonSchemaExamples: [1],
          }),
          employee_basic_pay_rule: ApiV1EmployeesBasicPayRuleUpdateRequestSerializerSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1EmployeesBasicPayRulesControllerUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdAllowanceRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ),
          month: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_allowance_rules: Schema.Array(ApiV1EmployeesAllowanceRuleSerializerSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdAllowanceRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
          year: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ).annotate({ description: '対象年', jsonSchemaExamples: [2024] }),
          month: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ).annotate({ description: '対象月', jsonSchemaExamples: [6] }),
          employee_allowance_rule: Schema.Struct({
            allowance_id: Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: '手当ID', jsonSchemaExamples: [1] }),
            amount: Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(-99999999),
              Schema.isLessThanOrEqualTo(99999999),
            ).annotate({ description: '金額（数値のみ）', jsonSchemaExamples: [30000] }),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_allowance_rule: Schema.optionalKey(ApiV1EmployeesAllowanceRuleSerializerSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1EmployeesEmployeeIdAllowanceRulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ),
          month: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdDeductionRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ),
          month: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_deduction_rules: Schema.Array(ApiV1EmployeesDeductionRuleSerializerSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdDeductionRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ),
          month: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          employee_deduction_rule: ApiV1EmployeesDeductionRuleUpdateRequestSerializerSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1EmployeesDeductionRulesControllerUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1EmployeesEmployeeIdDeductionRulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ),
          month: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdProfileCustomFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ jsonSchemaExamples: [1] }),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ).annotate({ jsonSchemaExamples: [2021] }),
          month: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ).annotate({ jsonSchemaExamples: [1] }),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdWorkRecordsDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          ApiV1EmployeesWorkRecordSerializerSchema,
          LegacyApiV1EmployeesWorkRecordSerializerSchema,
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdWorkRecordsDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
          body: Schema.Union([
            ApiV1EmployeesWorkRecordsControllerUpdateBodySchema,
            LegacyApiV1EmployeesWorkRecordsControllerUpdateBodySchema,
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1EmployeesWorkRecordSerializerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1EmployeesEmployeeIdWorkRecordsDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          work_records: Schema.optionalKey(Schema.Boolean),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ jsonSchemaExamples: [1] }),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ).annotate({ jsonSchemaExamples: [2021] }),
          month: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ).annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1EmployeesWorkRecordSummarySerializerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ jsonSchemaExamples: [1] }),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ).annotate({ jsonSchemaExamples: [2021] }),
          month: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ).annotate({ jsonSchemaExamples: [1] }),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '事業所ID（必須）', jsonSchemaExamples: [1] }),
          work_days: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(31),
            ).annotate({ description: '総勤務日数' }),
          ),
          work_days_on_weekdays: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(31),
            ).annotate({ description: '所定労働日の勤務日数' }),
          ),
          work_days_on_prescribed_holidays: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(31),
            ).annotate({ description: '所定休日の勤務日数' }),
          ),
          work_days_on_legal_holidays: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(31),
            ).annotate({ description: '法定休日の勤務日数' }),
          ),
          total_work_mins: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: '労働時間（分）' }),
          ),
          total_normal_work_mins: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: '所定労働時間（分）' }),
          ),
          total_excess_statutory_work_mins: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({
              description:
                '[deprecated] 給与計算に用いられる法定内残業時間（分） ※ 削除予定のため total_overtime_within_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
              jsonSchemaDeprecated: true,
            }),
          ),
          total_overtime_within_statutory_work_mins: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: '給与計算に用いられる法定内残業時間（分）' }),
          ),
          total_holiday_work_mins: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: '法定休日労働時間（分）' }),
          ),
          total_latenight_work_mins: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: '深夜労働時間（分）' }),
          ),
          total_actual_excess_statutory_work_mins: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({
              description:
                '[deprecated] 実労働時間ベースの法定内残業時間（分） ※ 削除予定のため total_actual_overtime_within_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
              jsonSchemaDeprecated: true,
            }),
          ),
          total_actual_overtime_within_statutory_work_mins: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: '実労働時間ベースの法定内残業時間（分）' }),
          ),
          total_overtime_work_mins: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({
              description:
                '[deprecated] 時間外労働時間（分） ※ 削除予定のため total_overtime_excess_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
              jsonSchemaDeprecated: true,
            }),
          ),
          total_overtime_excess_statutory_work_mins: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: '時間外労働時間（分）' }),
          ),
          total_prescribed_holiday_work_mins: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: '所定休日労働時間（分）' }),
          ),
          num_absences: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(31),
            ).annotate({ description: '欠勤日数' }),
          ),
          num_absences_for_deduction: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9999.999),
            ).annotate({
              description:
                '控除対象の欠勤日数\n\nフレックスタイム制の場合は、指定した値が反映されず無視されます。',
            }),
          ),
          total_lateness_mins: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: '遅刻時間（分）' }),
          ),
          total_lateness_mins_for_deduction: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({
              description:
                '控除対象の遅刻時間（分）\n\nフレックスタイム制と裁量労働制の場合は、指定した値が反映されず無視されます。',
            }),
          ),
          total_early_leaving_mins: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: '早退時間（分）' }),
          ),
          total_early_leaving_mins_for_deduction: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({
              description:
                '控除対象の早退時間（分）\n\nフレックスタイム制と裁量労働制の場合は、指定した値が反映されず無視されます。',
            }),
          ),
          num_paid_holidays: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(31),
            ).annotate({ description: '有給取得日数' }),
          ),
          total_shortage_work_mins: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: '不足時間（分）（フレックスタイム制でのみ使用）' }),
          ),
          total_deemed_paid_excess_statutory_work_mins: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({
              description:
                '[deprecated] みなし外の法定内残業時間（分）（裁量労働制でのみ使用） ※ 削除予定のため total_deemed_paid_overtime_within_statutory_work_mins を指定してください。両方指定した場合はエラーになります',
              jsonSchemaDeprecated: true,
            }),
          ),
          total_deemed_paid_overtime_within_statutory_work_mins: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: 'みなし外の法定内残業時間（分）（裁量労働制でのみ使用）' }),
          ),
          total_deemed_paid_overtime_except_normal_work_mins: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: 'みなし外の時間外労働時間（分）（裁量労働制でのみ使用）' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1EmployeesWorkRecordSummarySerializerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdTimeClocks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          from_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          to_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1EmployeesTimeClocksControllerIndexResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EmployeesEmployeeIdTimeClocks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '(required)' }),
          type: Schema.Literals(['clock_in', 'break_begin', 'break_end', 'clock_out']).annotate({
            description:
              '打刻種別（required）[clock_in:出勤, break_begin:休憩開始, break_end:休憩終了, clock_out:退勤]の何れか',
          }),
          base_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ).annotate({
              description:
                '打刻日。打刻が日をまたぐ場合に、前日の日付を指定します。(YYYY-MM-DD)(例:2018-07-31)',
              jsonSchemaExamples: ['2018-07-31'],
            }),
          ),
          datetime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
            ).annotate({
              description: '打刻時刻。(YYYY-MM-DD&nbsp;HH:MM:SS)(例:2018-07-31&nbsp;08:00:00)',
              jsonSchemaExamples: ['2018-07-31 08:00:00'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1EmployeesTimeClocksControllerCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdTimeClocksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1EmployeesTimeClocksControllerShowResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdTimeClocksAvailableTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(ApiV1EmployeesTimeClocksControllerAvailableTypesResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdSpecialHolidays: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ jsonSchemaExamples: [1] }),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          start_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          end_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_special_holidays: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt32(),
                    Schema.isGreaterThanOrEqualTo(1),
                    Schema.isLessThanOrEqualTo(2147483647),
                  ).annotate({ description: '特別休暇付与ID', jsonSchemaExamples: [1] }),
                ),
                company_id: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt32(),
                    Schema.isGreaterThanOrEqualTo(1),
                    Schema.isLessThanOrEqualTo(2147483647),
                  ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
                ),
                employee_id: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt32(),
                    Schema.isGreaterThanOrEqualTo(1),
                    Schema.isLessThanOrEqualTo(2147483647),
                  ).annotate({ description: '従業員ID', jsonSchemaExamples: [1] }),
                ),
                special_holiday_setting_id: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt32(),
                    Schema.isGreaterThanOrEqualTo(1),
                    Schema.isLessThanOrEqualTo(2147483647),
                  ).annotate({ description: '特別休暇設定ID', jsonSchemaExamples: [1] }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: '特別休暇名称',
                    jsonSchemaExamples: ['育休'],
                  }),
                ),
                type_name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: '特別休暇・休業休職種別名',
                    jsonSchemaExamples: ['育児休業日'],
                  }),
                ),
                paid_type: Schema.optionalKey(
                  Schema.Literals(['paid', 'unpaid']).annotate({
                    description: '有給・無給区分（paid: 有給、unpaid: 無休）',
                    jsonSchemaExamples: ['paid'],
                  }),
                ),
                attendance_rate_calc_type: Schema.optionalKey(
                  Schema.Literals([
                    'in_workdays',
                    'not_in_workdays',
                    'not_in_total_workdays',
                  ]).annotate({
                    description:
                      '出勤率計算方法（in_workdays: 出勤日数に含める、not_in_workdays: 出勤日数に含めない、not_in_total_workdays: 全労働日に含めない）',
                    jsonSchemaExamples: ['in_workdays'],
                  }),
                ),
                usage_day: Schema.optionalKey(
                  Schema.Literals(['full', 'half', 'hour']).annotate({
                    description: '最小消化単位（full: 全休、half: 半休、hour: 時間休）',
                    jsonSchemaExamples: ['half'],
                  }),
                ),
                valid_date_from: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ).annotate({ description: '有効期間開始日(YYYY-MM-DD)(例:2023-01-01)' }),
                ),
                valid_date_to: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ).annotate({ description: '有効期間終了日(YYYY-MM-DD)(例:2023-01-31)' }),
                ),
                days: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt32(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(2147483647),
                  ).annotate({ description: '付与日数', jsonSchemaExamples: [2] }),
                ),
                used: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(999999999.9999),
                  ).annotate({ description: '使用数', jsonSchemaExamples: [0.5] }),
                ),
                num_days_and_hours_used: Schema.optionalKey(
                  Schema.Struct({
                    days: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: '日数', jsonSchemaExamples: [0.5] }),
                    ),
                    hours: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt32()).annotate({
                        description: '時間数',
                        jsonSchemaExamples: [0],
                      }),
                    ),
                  }).annotate({ description: '使用日数・時間数' }),
                ),
                left: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(999999999.9999),
                  ).annotate({ description: '残数', jsonSchemaExamples: [1.5] }),
                ),
                num_days_and_hours_left: Schema.optionalKey(
                  Schema.Struct({
                    days: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: '日数', jsonSchemaExamples: [1.5] }),
                    ),
                    hours: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt32()).annotate({
                        description: '時間数',
                        jsonSchemaExamples: [0],
                      }),
                    ),
                  }).annotate({ description: '残日数・時間数' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ).annotate({ jsonSchemaExamples: [2021] }),
          month: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ).annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(ApiV1EmployeesAttendanceTagSummariesControllerShowResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ).annotate({ jsonSchemaExamples: [2021] }),
          month: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ).annotate({ jsonSchemaExamples: [1] }),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
          employee_attendance_tag_summaries: Schema.optionalKey(
            Schema.Array(ApiV1EmployeesAttendanceTagSummaryUpdateRequestSerializerSchema).annotate({
              description: '更新対象の勤怠タグサマリのリスト',
            }),
          ),
          employee_attendance_mins_tag_summaries: Schema.optionalKey(
            Schema.Array(
              ApiV1EmployeesAttendanceMinsTagSummaryUpdateRequestSerializerSchema,
            ).annotate({ description: '更新対象の時間数タグサマリのリスト' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponseSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdAttendanceTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1EmployeesAttendanceTagsControllerIndexResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdAttendanceTagsDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1EmployeesAttendanceTagsControllerShowResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EmployeesEmployeeIdAttendanceTagsDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
          employee_attendance_tags: Schema.optionalKey(
            Schema.Array(ApiV1EmployeesAttendanceTagUpdateRequestSerializerSchema).annotate({
              description: '更新対象の勤怠タグのリスト',
            }),
          ),
          employee_attendance_mins_tags: Schema.optionalKey(
            Schema.Array(ApiV1EmployeesAttendanceMinsTagUpdateRequestSerializerSchema).annotate({
              description: '更新対象の勤怠時間数タグのリスト',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1EmployeesAttendanceTagsControllerUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SalariesEmployeePayrollStatements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ),
          month: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        ApiV1SalariesEmployeePayrollStatementsControllerIndexResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SalariesEmployeePayrollStatementsEmployeeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ),
          month: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(ApiV1SalariesEmployeePayrollStatementsControllerShowResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SalariesEmployeePayrollStatementsEmployeeIdRemark: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ).annotate({ description: '更新対象の年', jsonSchemaExamples: [2024] }),
          month: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ).annotate({ description: '更新対象の月', jsonSchemaExamples: [10] }),
          remark: Schema.Struct({
            body: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({
              description: '備考本文（500 文字以内）',
              jsonSchemaExamples: ['備考の本文'],
            }),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_payroll_statement_remark: Schema.Struct({
            id: Schema.Number.check(Schema.isInt()).annotate({ description: '給与明細備考ID' }),
            employee_payroll_statement_id: Schema.Number.check(Schema.isInt()).annotate({
              description: '給与明細ID',
            }),
            body: Schema.String.annotate({ description: '備考本文' }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BonusesEmployeePayrollStatements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ),
          month: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ jsonSchemaExamples: [0] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1BonusesEmployeePayrollStatementsIndexSerializerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BonusesEmployeePayrollStatementsEmployeeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ),
          month: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(ApiV1BonusesEmployeePayrollStatementsControllerShowResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeeGroupMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          base_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
          with_no_payroll_calculation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          employee_ids: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 8192, {
                expected: 'a string of at most 8192 characters',
              }),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ jsonSchemaExamples: [0] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1EmployeeGroupMembershipsIndexSerializerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmployeesEmployeeIdGroupMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          base_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ jsonSchemaExamples: [0] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1EmployeesGroupMembershipsIndexSerializerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Groups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1GroupsIndexResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Groups: t.procedure
    .input(Schema.toStandardSchemaV1(ApiV1GroupCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ApiV1GroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1GroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '作成対象事業所ID（必須）', jsonSchemaExamples: [1] }),
          group: ApiV1GroupUpdateRequestParamsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1GroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1GroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Allowances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          frequency: Schema.optionalKey(
            Schema.Literals(['salary', 'salary_monthly', 'salary_this_month', 'bonus']),
          ),
          is_active: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1AllowancesIndexResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Allowances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          allowance: ApiV1AllowanceCreateRequestSerializerSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1AllowanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AllowancesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1AllowanceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Deductions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          frequency: Schema.optionalKey(
            Schema.Literals(['salary', 'salary_monthly', 'salary_this_month', 'bonus']),
          ),
          is_active: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1DeductionsIndexResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Deductions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          deduction: ApiV1DeductionCreateRequestSerializerSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1DeductionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DeductionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1DeductionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Positions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1PositionIndexResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Positions: t.procedure
    .input(Schema.toStandardSchemaV1(ApiV1PositionRequestSchema))
    .output(Schema.toStandardSchemaV1(ApiV1PositionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PositionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '作成対象事業所ID（必須）', jsonSchemaExamples: [1] }),
          position: ApiV1PositionRequestParamsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1PositionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1PositionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsMonthlyAttendances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['draft', 'in_progress', 'approved', 'feedback']).annotate({
              jsonSchemaExamples: ['in_progress'],
            }),
          ),
          application_number: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          start_issue_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          end_issue_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          approver_id: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          applicant_id: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          start_target_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          end_target_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          passed_auto_check: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ jsonSchemaExamples: [0] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1MonthlyAttendanceIndexResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsMonthlyAttendances: t.procedure
    .input(Schema.toStandardSchemaV1(ApiV1MonthlyAttendanceCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ApiV1MonthlyAttendanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsMonthlyAttendancesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1MonthlyAttendanceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ApprovalRequestsMonthlyAttendancesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '事業所ID（必須）', jsonSchemaExamples: [1] }),
          approval_flow_route_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '申請経路ID（必須）', jsonSchemaExamples: [1] }),
          approver_id: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: '承認者のユーザーID', jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1MonthlyAttendanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApprovalRequestsMonthlyAttendancesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsMonthlyAttendancesIdActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
          approval_action: Schema.Literals([
            'approve',
            'cancel',
            'feedback',
            'force_feedback',
          ]).annotate({
            description:
              '申請操作。（approve:承認、cancel:取り消し、feedback:差戻し、force_feedback:承認取り消し）',
            jsonSchemaExamples: ['approve'],
          }),
          target_round: Schema.NullOr(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ).annotate({
            description:
              '対象round。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。取得APIレスポンス.current_roundを送信してください。',
            jsonSchemaExamples: [1],
          }),
          target_step_id: Schema.NullOr(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ).annotate({
            description:
              '対象承認ステップID。取得APIレスポンス.current_step_idを送信してください。',
            jsonSchemaExamples: [1],
          }),
          next_approver_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ).annotate({
              description: '次のステップの承認者のユーザーID',
              jsonSchemaExamples: [1],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1MonthlyAttendanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsWorkTimes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['draft', 'in_progress', 'approved', 'feedback']).annotate({
              jsonSchemaExamples: ['in_progress'],
            }),
          ),
          application_number: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          start_issue_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          end_issue_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          approver_id: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          applicant_id: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          start_target_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          end_target_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          passed_auto_check: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ jsonSchemaExamples: [0] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          work_times: Schema.Array(ApiV1WorkTimeIndexResponseParamsSchema),
          total_count: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '合計件数', jsonSchemaExamples: [1] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsWorkTimes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '事業所ID（必須）', jsonSchemaExamples: [1] }),
          target_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ).annotate({ description: '対象日（必須）' }),
          clear_work_time: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'false: 勤務時間を修正する  \ntrue: 勤務時間を削除する\n\n勤務時間を削除する場合は以下のパラメータは指定しないでください。\n- work_records\n- lateness_mins\n- early_leaving_mins\n- break_records',
          }),
          work_records: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({ description: '勤務時間のリスト' }),
          ),
          lateness_mins: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: '遅刻分の時間（分単位）',
            }),
          ),
          early_leaving_mins: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: '早退分の時間（分単位）',
            }),
          ),
          break_records: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({ description: '休憩時間のリスト' }),
          ),
          comment: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: '申請理由', jsonSchemaExamples: ['申請理由'] }),
          ),
          approval_flow_route_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '申請経路ID（必須）', jsonSchemaExamples: [1] }),
          approver_id: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: '承認者のユーザーID', jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ work_time: ApiV1WorkTimeResponseParamsSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsWorkTimesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Paths1api1v11approvalRequests1workTimesPostResponses201ContentApplication1jsonSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ApprovalRequestsWorkTimesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          body: Paths1api1v11approvalRequests1workTimesPostRequestBodyContentApplication1jsonSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Paths1api1v11approvalRequests1workTimesPostResponses201ContentApplication1jsonSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApprovalRequestsWorkTimesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsWorkTimesIdActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
          approval_action: Schema.Literals([
            'approve',
            'cancel',
            'feedback',
            'force_feedback',
          ]).annotate({
            description:
              '申請操作。（approve:承認、cancel:取り消し、feedback:差戻し、force_feedback:承認取り消し）',
            jsonSchemaExamples: ['approve'],
          }),
          target_round: Schema.NullOr(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ).annotate({
            description:
              '対象round。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。取得APIレスポンス.current_roundを送信してください。',
            jsonSchemaExamples: [1],
          }),
          target_step_id: Schema.NullOr(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ).annotate({
            description:
              '対象承認ステップID。取得APIレスポンス.current_step_idを送信してください。',
            jsonSchemaExamples: [1],
          }),
          next_approver_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ).annotate({
              description: '次のステップの承認者のユーザーID',
              jsonSchemaExamples: [1],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Paths1api1v11approvalRequests1workTimesPostResponses201ContentApplication1jsonSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsPaidHolidays: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['draft', 'in_progress', 'approved', 'feedback']).annotate({
              jsonSchemaExamples: ['in_progress'],
            }),
          ),
          application_number: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          start_issue_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          end_issue_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          approver_id: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          applicant_id: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          start_target_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          end_target_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          passed_auto_check: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ jsonSchemaExamples: [0] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1PaidHolidayIndexResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsPaidHolidays: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([ApiV1PaidHolidayRequestSchema, LegacyApiV1PaidHolidayRequestSchema]),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1PaidHolidayResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsPaidHolidaysId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1PaidHolidayResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ApprovalRequestsPaidHolidaysId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          body: Schema.Union([ApiV1PaidHolidayRequestSchema, LegacyApiV1PaidHolidayRequestSchema]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1PaidHolidayResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApprovalRequestsPaidHolidaysId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsPaidHolidaysIdActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
          approval_action: Schema.Literals([
            'approve',
            'cancel',
            'feedback',
            'force_feedback',
          ]).annotate({
            description:
              '申請操作。（approve:承認、cancel:取り消し、feedback:差戻し、force_feedback:承認取り消し）',
            jsonSchemaExamples: ['approve'],
          }),
          target_round: Schema.NullOr(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ).annotate({
            description:
              '対象round。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。取得APIレスポンス.current_roundを送信してください。',
            jsonSchemaExamples: [1],
          }),
          target_step_id: Schema.NullOr(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ).annotate({
            description:
              '対象承認ステップID。取得APIレスポンス.current_step_idを送信してください。',
            jsonSchemaExamples: [1],
          }),
          next_approver_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ).annotate({
              description: '次のステップの承認者のユーザーID',
              jsonSchemaExamples: [1],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1PaidHolidayResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsSpecialHolidays: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['draft', 'in_progress', 'approved', 'feedback']).annotate({
              jsonSchemaExamples: ['in_progress'],
            }),
          ),
          application_number: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          start_issue_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          end_issue_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          approver_id: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          applicant_id: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          start_target_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          end_target_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          passed_auto_check: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ jsonSchemaExamples: [0] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1specialHolidayIndexResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsSpecialHolidays: t.procedure
    .input(Schema.toStandardSchemaV1(ApiV1specialHolidayRequestSchema))
    .output(Schema.toStandardSchemaV1(ApiV1specialHolidayResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsSpecialHolidaysId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1specialHolidayResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ApprovalRequestsSpecialHolidaysId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '事業所ID（必須）', jsonSchemaExamples: [1] }),
          target_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ).annotate({ description: '対象日（必須）', jsonSchemaExamples: ['2018-07-31'] }),
          special_holiday_setting_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '特別休暇設定ID（必須）', jsonSchemaExamples: [1] }),
          holiday_type: Schema.Literals(['full', 'half', 'morning', 'afternoon', 'hour']).annotate({
            description:
              '取得単位（必須）（full:全休、half:半休、morning:午前休、 afternoon:午後休、hour:時間休）',
            jsonSchemaExamples: ['half'],
          }),
          start_at: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}?$/)).annotate({
              description: '取得予定開始時間（条件付き必須）\n取得単位が半休、時間休の場合は必須',
              jsonSchemaExamples: ['12:00'],
            }),
          ),
          end_at: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}?$/)).annotate({
              description: '取得予定終了時間（条件付き必須）\n取得単位が半休、時間休の場合は必須',
              jsonSchemaExamples: ['23:59'],
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: '申請理由', jsonSchemaExamples: ['申請理由'] }),
          ),
          approval_flow_route_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '申請経路ID（必須）', jsonSchemaExamples: [1] }),
          approver_id: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: '承認者のユーザーID', jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1specialHolidayResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApprovalRequestsSpecialHolidaysId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsSpecialHolidaysIdActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
          approval_action: Schema.Literals([
            'approve',
            'cancel',
            'feedback',
            'force_feedback',
          ]).annotate({
            description:
              '申請操作。（approve:承認、cancel:取り消し、feedback:差戻し、force_feedback:承認取り消し）',
            jsonSchemaExamples: ['approve'],
          }),
          target_round: Schema.NullOr(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ).annotate({
            description:
              '対象round。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。取得APIレスポンス.current_roundを送信してください。',
            jsonSchemaExamples: [1],
          }),
          target_step_id: Schema.NullOr(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ).annotate({
            description:
              '対象承認ステップID。取得APIレスポンス.current_step_idを送信してください。',
            jsonSchemaExamples: [1],
          }),
          next_approver_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ).annotate({
              description: '次のステップの承認者のユーザーID',
              jsonSchemaExamples: [1],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1specialHolidayResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsOvertimeWorks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['draft', 'in_progress', 'approved', 'feedback']).annotate({
              jsonSchemaExamples: ['in_progress'],
            }),
          ),
          application_number: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          start_issue_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          end_issue_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          approver_id: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          applicant_id: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          start_target_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          end_target_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          passed_auto_check: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ jsonSchemaExamples: [0] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1OvertimeWorkIndexResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsOvertimeWorks: t.procedure
    .input(Schema.toStandardSchemaV1(ApiV1OvertimeWorkRequestSchema))
    .output(Schema.toStandardSchemaV1(ApiV1OvertimeWorkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsOvertimeWorksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1OvertimeWorkResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ApprovalRequestsOvertimeWorksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '事業所ID（必須）', jsonSchemaExamples: [1] }),
          target_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ).annotate({ description: '対象日（必須）' }),
          start_at: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)).annotate({
              description: '取得予定開始時間',
              jsonSchemaExamples: ['12:00'],
            }),
          ),
          end_at: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)).annotate({
              description: '取得予定終了時間',
              jsonSchemaExamples: ['23:59'],
            }),
          ),
          early_work_start_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
            ).annotate({
              description:
                '実績反映ありの早出申請の開始予定時刻  \n実績反映ありの早出申請する場合は必須',
              jsonSchemaExamples: ['12:00'],
            }),
          ),
          early_work_end_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
            ).annotate({
              description:
                '実績反映ありの早出申請の終了予定時刻  \n実績反映ありの早出申請する場合は必須',
              jsonSchemaExamples: ['23:59'],
            }),
          ),
          overtime_work_start_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
            ).annotate({
              description:
                '実績反映ありの残業申請の開始予定時刻  \n実績反映ありの残業申請する場合は必須',
              jsonSchemaExamples: ['12:00'],
            }),
          ),
          overtime_work_end_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
            ).annotate({
              description:
                '実績反映ありの残業申請の終了予定時刻  \n実績反映ありの残業申請する場合は必須',
              jsonSchemaExamples: ['23:59'],
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: '申請理由', jsonSchemaExamples: ['申請理由'] }),
          ),
          approval_flow_route_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '申請経路ID（必須）', jsonSchemaExamples: [1] }),
          approver_id: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: '承認者のユーザーID', jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1OvertimeWorkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApprovalRequestsOvertimeWorksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApprovalRequestsOvertimeWorksIdActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
          approval_action: Schema.Literals([
            'approve',
            'cancel',
            'feedback',
            'force_feedback',
          ]).annotate({
            description:
              '申請操作。（approve:承認、cancel:取り消し、feedback:差戻し、force_feedback:承認取り消し）',
            jsonSchemaExamples: ['approve'],
          }),
          target_round: Schema.NullOr(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ).annotate({
            description:
              '対象round。差戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。取得APIレスポンス.current_roundを送信してください。',
            jsonSchemaExamples: [1],
          }),
          target_step_id: Schema.NullOr(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ).annotate({
            description:
              '対象承認ステップID。取得APIレスポンス.current_step_idを送信してください。',
            jsonSchemaExamples: [1],
          }),
          next_approver_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ).annotate({
              description: '次のステップの承認者のユーザーID',
              jsonSchemaExamples: [1],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1OvertimeWorkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalRequestsOvertimeWorksSetting: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          date: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: '所定出勤時刻', jsonSchemaExamples: ['12:00'] }),
          ),
          end_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: '所定退勤時刻', jsonSchemaExamples: ['23:59'] }),
          ),
          should_reflect_in_work_record: Schema.Boolean.annotate({
            description: '勤務カレンダーに反映するかどうか',
            jsonSchemaExamples: [true],
          }),
          early_work_mins_unit: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isInt()).annotate({
                jsonSchemaExamples: [[0, 15, 30, 45]],
              }),
            ).annotate({ description: '早出に指定できる分の単位' }),
          ),
          overtime_work_mins_unit: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [[0, 30]] }),
            ).annotate({ description: '残業に指定できる分の単位' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalFlowRoutes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          included_user_id: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          usage: Schema.optionalKey(
            Schema.Literals(['AttendanceWorkflow', 'PersonalDataWorkflow']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1ApprovalFlowRoutesIndexResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApprovalFlowRoutesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1ApprovalFlowRouteResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1YearendAdjustmentsYearEmployees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1EmployeeYearendAdjustmentControllerIndexResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1YearendAdjustmentsYearEmployeesEmployeeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiV1EmployeeYearendAdjustmentControllerShowResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1YearendAdjustmentsYearEmployeesEmployeeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '更新対象事業所ID（必須）', jsonSchemaExamples: [1] }),
          employee: ApiV1EmployeeYearendAdjustmentEmployeeUpdateRequestSerializerSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponseSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1YearendAdjustmentsYearPayrollAndBonusEmployeeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '更新対象事業所ID（必須）', jsonSchemaExamples: [1] }),
          payroll_and_bonus:
            ApiV1EmployeeYearendAdjustmentPayrollAndBonusUpdateRequestSerializerSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusResponseSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1YearendAdjustmentsYearDependentsEmployeeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '更新対象事業所ID（必須）', jsonSchemaExamples: [1] }),
          dependents: Schema.Array(
            ApiV1EmployeeYearendAdjustmentDependentUpdateRequestSerializerSchema,
          ).annotate({ description: '家族情報' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponseSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1YearendAdjustmentsYearPreviousJobsEmployeeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '更新対象事業所ID（必須）', jsonSchemaExamples: [1] }),
          previous_job: ApiV1EmployeeYearendAdjustmentPreviousJobUpdateRequestSerializerSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponseSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1YearendAdjustmentsYearPreviousJobsEmployeeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1YearendAdjustmentsYearInsurancesEmployeeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '更新対象事業所ID（必須）', jsonSchemaExamples: [1] }),
          insurance: ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializerSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1YearendAdjustmentsYearInsurancesEmployeeIdId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '更新対象事業所ID（必須）', jsonSchemaExamples: [1] }),
          insurance: ApiV1EmployeeYearendAdjustmentInsuranceUpdateRequestSerializerSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1YearendAdjustmentsYearInsurancesEmployeeIdId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1YearendAdjustmentsYearHousingLoanDeductionsEmployeeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '更新対象事業所ID（必須）', jsonSchemaExamples: [1] }),
          housing_loan_deduction: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(999999999),
          ).annotate({ description: '住宅借入金等特別控除（必須）', jsonSchemaExamples: [1] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          housing_loan_deduction: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(999999999),
            ).annotate({ description: '住宅借入金等特別控除', jsonSchemaExamples: [1] }),
          ),
          housing_loans: Schema.optionalKey(
            Schema.Array(ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema).annotate({
              description: '住宅ローン',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1YearendAdjustmentsYearHousingLoansEmployeeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '更新対象事業所ID（必須）', jsonSchemaExamples: [1] }),
          housing_loan: ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializerSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1YearendAdjustmentsYearHousingLoansEmployeeIdId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '更新対象事業所ID（必須）', jsonSchemaExamples: [1] }),
          housing_loan: ApiV1EmployeeYearendAdjustmentHousingLoanUpdateRequestSerializerSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1YearendAdjustmentsYearHousingLoansEmployeeIdId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ),
          employee_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
