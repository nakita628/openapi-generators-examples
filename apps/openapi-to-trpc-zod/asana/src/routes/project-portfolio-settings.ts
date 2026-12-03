import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ProjectPortfolioSettingResponseSchema,
  ProjectPortfolioSettingUpdateRequestSchema,
} from '../components'

const t = initTRPC.create()

export const projectPortfolioSettingsRouter = t.router({
  getProjectPortfolioSettingsProjectPortfolioSettingGid: t.procedure
    .input(
      z.object({
        project_portfolio_setting_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(z.enum(['created_at', 'is_access_control_inherited', 'portfolio', 'project']))
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectPortfolioSettingResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectPortfolioSettingsProjectPortfolioSettingGid: t.procedure
    .input(
      z.object({
        project_portfolio_setting_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(z.enum(['created_at', 'is_access_control_inherited', 'portfolio', 'project']))
          .exactOptional(),
        data: ProjectPortfolioSettingUpdateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectPortfolioSettingResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
