import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ProjectPortfolioSettingResponseSchema,
  ProjectPortfolioSettingUpdateRequestSchema,
} from '../components'

export const getProjectPortfolioSettingsProjectPortfolioSettingGid = os
  .route({
    method: 'GET',
    path: '/project_portfolio_settings/{project_portfolio_setting_gid}',
    tags: ['Project portfolio settings'],
    summary: 'Get a project portfolio setting',
    description:
      '<b>Required scope: </b><code>project_portfolio_settings:read</code>\n\nReturns the complete project portfolio setting record for a single project portfolio setting.',
    successDescription: 'Successfully retrieved the requested project portfolio setting.',
  })
  .input(
    z.object({
      project_portfolio_setting_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['created_at', 'is_access_control_inherited', 'portfolio', 'project'])),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ProjectPortfolioSettingResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectPortfolioSettingsProjectPortfolioSettingGid = os
  .route({
    method: 'PUT',
    path: '/project_portfolio_settings/{project_portfolio_setting_gid}',
    tags: ['Project portfolio settings'],
    summary: 'Update a project portfolio setting',
    description:
      '<b>Required scope: </b><code>project_portfolio_settings:write</code>\n\nAn existing project portfolio setting can be updated by making a PUT\nrequest on the URL for that setting. Only the fields provided in the\n`data` block will be updated; any unspecified fields will remain\nunchanged.\n\nReturns the complete updated project portfolio setting record.',
    successDescription: 'Successfully updated the project portfolio setting.',
  })
  .input(
    z.object({
      project_portfolio_setting_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['created_at', 'is_access_control_inherited', 'portfolio', 'project'])),
          ),
        )
        .exactOptional(),
      data: ProjectPortfolioSettingUpdateRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: ProjectPortfolioSettingResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
