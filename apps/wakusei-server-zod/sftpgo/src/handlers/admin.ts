import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AdminProfileSchema,
  AdminTOTPConfigSchema,
  ApiResponseSchema,
  PwdChangeSchema,
  RecoveryCodeSchema,
  TOTPConfigSchema,
} from '../components'

export const putAdminChangepwd = os
  .route({
    method: 'PUT',
    path: '/admin/changepwd',
    tags: ['admins'],
    summary: 'Change admin password',
    description: 'Changes the password for the logged in admin',
    successDescription: 'successful operation',
  })
  .input(PwdChangeSchema)
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminProfile = os
  .route({
    method: 'GET',
    path: '/admin/profile',
    tags: ['admins'],
    summary: 'Get admin profile',
    description: 'Returns the profile for the logged in admin',
    successDescription: 'successful operation',
  })
  .output(AdminProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminProfile = os
  .route({
    method: 'PUT',
    path: '/admin/profile',
    tags: ['admins'],
    summary: 'Update admin profile',
    description: 'Allows to update the profile for the logged in admin',
    successDescription: 'successful operation',
  })
  .input(AdminProfileSchema)
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdmin2faRecoverycodes = os
  .route({
    method: 'GET',
    path: '/admin/2fa/recoverycodes',
    tags: ['admins'],
    summary: 'Get recovery codes',
    description:
      'Returns the recovery codes for the logged in admin. Recovery codes can be used if the admin loses access to their second factor auth device. Recovery codes are returned unencrypted',
    successDescription: 'successful operation',
  })
  .output(z.array(RecoveryCodeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdmin2faRecoverycodes = os
  .route({
    method: 'POST',
    path: '/admin/2fa/recoverycodes',
    tags: ['admins'],
    summary: 'Generate recovery codes',
    description:
      'Generates new recovery codes for the logged in admin. Generating new recovery codes you automatically invalidate old ones',
    successDescription: 'successful operation',
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminTotpConfigs = os
  .route({
    method: 'GET',
    path: '/admin/totp/configs',
    tags: ['admins'],
    summary: 'Get available TOTP configuration',
    description: 'Returns the available TOTP configurations for the logged in admin',
    successDescription: 'successful operation',
  })
  .output(z.array(TOTPConfigSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminTotpGenerate = os
  .route({
    method: 'POST',
    path: '/admin/totp/generate',
    tags: ['admins'],
    summary: 'Generate a new TOTP secret',
    description:
      'Generates a new TOTP secret, including the QR code as png, using the specified configuration for the logged in admin',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      config_name: z
        .string()
        .meta({ description: 'name of the configuration to use to generate the secret' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      config_name: z.string().exactOptional(),
      issuer: z.string().exactOptional(),
      secret: z.string().exactOptional(),
      url: z.string().exactOptional(),
      qr_code: z.string().meta({ description: 'QR code png encoded as BASE64' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminTotpValidate = os
  .route({
    method: 'POST',
    path: '/admin/totp/validate',
    tags: ['admins'],
    summary: 'Validate a one time authentication code',
    description:
      'Checks if the given authentication code can be validated using the specified secret and config name',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      config_name: z
        .string()
        .meta({ description: 'name of the configuration to use to validate the passcode' })
        .exactOptional(),
      passcode: z.string().meta({ description: 'passcode to validate' }).exactOptional(),
      secret: z
        .string()
        .meta({ description: 'secret to use to validate the passcode' })
        .exactOptional(),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminTotpSave = os
  .route({
    method: 'POST',
    path: '/admin/totp/save',
    tags: ['admins'],
    summary: 'Save a TOTP config',
    description: 'Saves the specified TOTP config for the logged in admin',
    successDescription: 'successful operation',
  })
  .input(AdminTOTPConfigSchema)
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
