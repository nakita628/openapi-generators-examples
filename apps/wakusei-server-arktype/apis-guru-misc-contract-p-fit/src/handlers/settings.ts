import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DashboardSettingsModelGetSchema,
  DashboardSettingsModelPatchSchema,
  ReviewSettingsModelGetSchema,
  ReviewSettingsModelPatchSchema,
} from '../components'

export const getSettingsDashboard = os
  .route({
    method: 'GET',
    path: '/settings/dashboard',
    tags: ['settings'],
    summary: 'Get scoped dashboard setting',
    description: 'Get the dashboard settings for the given scope (project or inbox)',
    successDescription: 'Success',
  })
  .input(
    type({
      'scope?': type('string'),
      'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DashboardSettingsModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSettingsDashboard = os
  .route({
    method: 'PATCH',
    path: '/settings/dashboard',
    tags: ['settings'],
    summary: 'Update scoped dashboard setting',
    description:
      'Update the dashboard settings for the given scope (project or inbox)\n\n**Permission required:** edit_dashboard_settings',
    successDescription: 'Success',
  })
  .input(DashboardSettingsModelPatchSchema)
  .output(DashboardSettingsModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsReview = os
  .route({
    method: 'GET',
    path: '/settings/review',
    tags: ['settings'],
    summary: 'Get scoped review setting',
    description: 'Get the review settings for the given scope (project or inbox)',
    successDescription: 'Success',
  })
  .input(
    type({
      'scope?': type('string'),
      'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(ReviewSettingsModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSettingsReview = os
  .route({
    method: 'PATCH',
    path: '/settings/review',
    tags: ['settings'],
    summary: 'Update scoped review setting',
    description:
      'Update the review settings for the given scope (project or inbox)\n\n**Permission required:** edit_review_settings',
    successDescription: 'Success',
  })
  .input(ReviewSettingsModelPatchSchema)
  .output(ReviewSettingsModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
