import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ProjectPortfolioSettingResponseSchema,
  ProjectPortfolioSettingUpdateRequestSchema,
} from '../components'

const t = initTRPC.create()

export const projectPortfolioSettingsRouter = t.router({
  getProjectPortfolioSettingsProjectPortfolioSettingGid: t.procedure
    .input(
      v.object({
        project_portfolio_setting_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist(['created_at', 'is_access_control_inherited', 'portfolio', 'project']),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ProjectPortfolioSettingResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectPortfolioSettingsProjectPortfolioSettingGid: t.procedure
    .input(
      v.object({
        project_portfolio_setting_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist(['created_at', 'is_access_control_inherited', 'portfolio', 'project']),
          ),
        ),
        data: v.optional(ProjectPortfolioSettingUpdateRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: ProjectPortfolioSettingResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
