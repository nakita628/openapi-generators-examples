import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      project_portfolio_setting_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['created_at', 'is_access_control_inherited', 'portfolio', 'project']),
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: ProjectPortfolioSettingResponseSchema })))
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
    v.object({
      project_portfolio_setting_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['created_at', 'is_access_control_inherited', 'portfolio', 'project']),
          ),
        ),
      ),
      data: v.optional(ProjectPortfolioSettingUpdateRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: ProjectPortfolioSettingResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
