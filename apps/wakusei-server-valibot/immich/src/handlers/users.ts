import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CalendarHeatmapResponseDtoSchema,
  CalendarHeatmapTypeSchema,
  CreateProfileImageResponseDtoSchema,
  LicenseKeyDtoSchema,
  OnboardingDtoSchema,
  OnboardingResponseDtoSchema,
  UserAdminResponseDtoSchema,
  UserLicenseSchema,
  UserPreferencesResponseDtoSchema,
  UserPreferencesUpdateDtoSchema,
  UserResponseDtoSchema,
  UserUpdateMeDtoSchema,
} from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['Users'],
    summary: 'Get all users',
    description: 'Retrieve a list of all users on the server.',
  })
  .output(v.array(UserResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersMe = os
  .route({
    method: 'GET',
    path: '/users/me',
    tags: ['Users'],
    summary: 'Get current user',
    description: 'Retrieve information about the user making the API request.',
  })
  .output(UserAdminResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersMe = os
  .route({
    method: 'PUT',
    path: '/users/me',
    tags: ['Users'],
    summary: 'Update current user',
    description: 'Update the current user making the API request.',
  })
  .input(UserUpdateMeDtoSchema)
  .output(UserAdminResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersMeCalendarHeatmap = os
  .route({
    method: 'GET',
    path: '/users/me/calendar-heatmap',
    tags: ['Users'],
    summary: 'Retrieve calendar heatmap activity',
    description: 'Retrieve activity counts for a specified period, in a calendar heatmap format.',
  })
  .input(
    v.object({
      from: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ examples: ['2024-01-01'] }),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ examples: ['2024-01-01'] }),
        ),
      ),
      type: v.optional(v.optional(CalendarHeatmapTypeSchema, 'Upload')),
    }),
  )
  .output(CalendarHeatmapResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersMeLicense = os
  .route({
    method: 'GET',
    path: '/users/me/license',
    tags: ['Users'],
    summary: 'Retrieve user product key',
    description:
      'Retrieve information about whether the current user has a registered product key.',
  })
  .output(UserLicenseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersMeLicense = os
  .route({
    method: 'PUT',
    path: '/users/me/license',
    tags: ['Users'],
    summary: 'Set user product key',
    description: 'Register a product key for the current user.',
  })
  .input(LicenseKeyDtoSchema)
  .output(UserLicenseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersMeLicense = os
  .route({
    method: 'DELETE',
    path: '/users/me/license',
    tags: ['Users'],
    summary: 'Delete user product key',
    description: 'Delete the registered product key for the current user.',
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersMeOnboarding = os
  .route({
    method: 'GET',
    path: '/users/me/onboarding',
    tags: ['Users'],
    summary: 'Retrieve user onboarding',
    description: 'Retrieve the onboarding status of the current user.',
  })
  .output(OnboardingResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersMeOnboarding = os
  .route({
    method: 'PUT',
    path: '/users/me/onboarding',
    tags: ['Users'],
    summary: 'Update user onboarding',
    description: 'Update the onboarding status of the current user.',
  })
  .input(OnboardingDtoSchema)
  .output(OnboardingResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersMeOnboarding = os
  .route({
    method: 'DELETE',
    path: '/users/me/onboarding',
    tags: ['Users'],
    summary: 'Delete user onboarding',
    description: 'Delete the onboarding status of the current user.',
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersMePreferences = os
  .route({
    method: 'GET',
    path: '/users/me/preferences',
    tags: ['Users'],
    summary: 'Get my preferences',
    description: 'Retrieve the preferences for the current user.',
  })
  .output(UserPreferencesResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersMePreferences = os
  .route({
    method: 'PUT',
    path: '/users/me/preferences',
    tags: ['Users'],
    summary: 'Update my preferences',
    description: 'Update the preferences of the current user.',
  })
  .input(UserPreferencesUpdateDtoSchema)
  .output(UserPreferencesResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersProfileImage = os
  .route({
    method: 'POST',
    path: '/users/profile-image',
    tags: ['Users'],
    summary: 'Create user profile image',
    description: 'Upload and set a new profile image for the current user.',
    successStatus: 201,
  })
  .output(CreateProfileImageResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersProfileImage = os
  .route({
    method: 'DELETE',
    path: '/users/profile-image',
    tags: ['Users'],
    summary: 'Delete user profile image',
    description: 'Delete the profile image of the current user.',
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersId = os
  .route({
    method: 'GET',
    path: '/users/{id}',
    tags: ['Users'],
    summary: 'Retrieve a user',
    description: 'Retrieve a specific user by their ID.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  )
  .output(UserResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdProfileImage = os
  .route({
    method: 'GET',
    path: '/users/{id}/profile-image',
    tags: ['Users'],
    summary: 'Retrieve user profile image',
    description: 'Retrieve the profile image file for a user.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
