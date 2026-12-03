import { os } from '@orpc/server'
import * as z from 'zod'

export const getOauth2IdpNameLogin = os
  .route({
    method: 'GET',
    path: '/oauth2/{idp_name}/login',
    summary: 'Login',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      idp_name: z
        .string()
        .regex(/[a-z0-9_]+/)
        .min(1),
      returnUrl: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauth2IdpNameLogin = os
  .route({
    method: 'POST',
    path: '/oauth2/{idp_name}/login',
    summary: 'Login',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      idp_name: z
        .string()
        .regex(/[a-z0-9_]+/)
        .min(1),
      returnUrl: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth2IdpNameTokens = os
  .route({
    method: 'GET',
    path: '/oauth2/{idp_name}/tokens',
    summary: 'Create Tokens',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      idp_name: z
        .string()
        .regex(/[a-z0-9_]+/)
        .min(1),
      state: z.string(),
      code: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
      error: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
      error_description: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
