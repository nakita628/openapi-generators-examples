import { os } from '@orpc/server'
import * as v from 'valibot'

export const getOauth2IdpNameLogin = os
  .route({
    method: 'GET',
    path: '/oauth2/{idp_name}/login',
    summary: 'Login',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      idp_name: v.pipe(v.string(), v.regex(/[a-z0-9_]+/), v.minCodePoints(1)),
      returnUrl: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
      ),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauth2IdpNameLogin = os
  .route({
    method: 'POST',
    path: '/oauth2/{idp_name}/login',
    summary: 'Login',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      idp_name: v.pipe(v.string(), v.regex(/[a-z0-9_]+/), v.minCodePoints(1)),
      returnUrl: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
      ),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth2IdpNameTokens = os
  .route({
    method: 'GET',
    path: '/oauth2/{idp_name}/tokens',
    summary: 'Create Tokens',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      idp_name: v.pipe(v.string(), v.regex(/[a-z0-9_]+/), v.minCodePoints(1)),
      state: v.string(),
      code: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
      ),
      error: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
      ),
      error_description: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
      ),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
