import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ProjectPortfolioSettingResponseSchema,
  ProjectPortfolioSettingUpdateRequestSchema,
} from '../components'

const t = initTRPC.create()

export const projectPortfolioSettingsRouter = t.router({
  getProjectPortfolioSettingsProjectPortfolioSettingGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_portfolio_setting_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'is_access_control_inherited',
                'portfolio',
                'project',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(ProjectPortfolioSettingResponseSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectPortfolioSettingsProjectPortfolioSettingGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_portfolio_setting_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'is_access_control_inherited',
                'portfolio',
                'project',
              ]),
            ),
          ),
          data: Schema.optionalKey(ProjectPortfolioSettingUpdateRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(ProjectPortfolioSettingResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
