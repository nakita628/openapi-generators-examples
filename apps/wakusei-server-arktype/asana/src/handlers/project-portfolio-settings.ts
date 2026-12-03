import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      project_portfolio_setting_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'created_at' | 'is_access_control_inherited' | 'portfolio' | 'project'").array(),
        ),
      ),
    }),
  )
  .output(type({ 'data?': ProjectPortfolioSettingResponseSchema }))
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
    type({
      project_portfolio_setting_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'created_at' | 'is_access_control_inherited' | 'portfolio' | 'project'").array(),
        ),
      ),
      'data?': ProjectPortfolioSettingUpdateRequestSchema,
    }),
  )
  .output(type({ 'data?': ProjectPortfolioSettingResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
