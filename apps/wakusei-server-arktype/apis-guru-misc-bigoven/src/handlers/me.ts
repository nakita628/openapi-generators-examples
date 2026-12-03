import { os } from '@orpc/server'
import {
  API2ControllersWebAPIMeControllerPreferenceOptionsSchema,
  API2ModelsBigOvenUserSchema,
  API2ModelsPersonalSchema,
  API2ModelsPreferenceSchema,
  API2ModelsProfileSchema,
} from '../components'

export const getMe = os
  .route({ method: 'GET', path: '/me', tags: ['Me'], summary: 'Indexes this instance.' })
  .output(API2ModelsBigOvenUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMe = os
  .route({ method: 'PUT', path: '/me', tags: ['Me'], summary: 'Puts me.' })
  .input(API2ModelsBigOvenUserSchema)
  .output(API2ModelsBigOvenUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMePersonal = os
  .route({ method: 'PUT', path: '/me/personal', tags: ['Me'], summary: 'Puts me personal.' })
  .input(API2ModelsPersonalSchema)
  .output(API2ModelsBigOvenUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMePreferences = os
  .route({ method: 'PUT', path: '/me/preferences', tags: ['Me'], summary: 'Puts me preferences.' })
  .input(API2ModelsPreferenceSchema)
  .output(API2ModelsBigOvenUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMePreferencesOptions = os
  .route({
    method: 'GET',
    path: '/me/preferences/options',
    tags: ['Me'],
    summary: 'Gets the options.',
  })
  .output(API2ControllersWebAPIMeControllerPreferenceOptionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMeProfile = os
  .route({ method: 'PUT', path: '/me/profile', tags: ['Me'], summary: 'Puts me.' })
  .input(API2ModelsProfileSchema)
  .output(API2ModelsBigOvenUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeSkinny = os
  .route({ method: 'GET', path: '/me/skinny', tags: ['Me'], summary: 'Skinnies this instance.' })
  .output(API2ModelsBigOvenUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
