import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CursorSchema,
  IntrospectionSchema,
  ItemUsageItemsSchema,
  ResetCursorSchema,
  SignInAttemptItemsSchema,
} from '../components'

export const getApiAuthIntrospect = os
  .route({
    method: 'GET',
    path: '/api/auth/introspect',
    tags: ['auth'],
    summary: 'Performs introspection of the provided Bearer JWT token',
    successDescription: 'Introspection object',
  })
  .output(IntrospectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Itemusages = os
  .route({
    method: 'POST',
    path: '/api/v1/itemusages',
    tags: ['api-v1'],
    summary: 'Retrieves item usages',
    description: 'This endpoint requires your JSON Web Token to have the *itemusages* feature.',
    successDescription: 'Item usages response object',
  })
  .input(v.union([CursorSchema, ResetCursorSchema]))
  .output(ItemUsageItemsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Signinattempts = os
  .route({
    method: 'POST',
    path: '/api/v1/signinattempts',
    tags: ['api-v1'],
    summary: 'Retrieves sign-in attempts',
    description: 'This endpoint requires your JSON Web Token to have the *signinattempts* feature.',
    successDescription: 'Sign-in attempts response object',
  })
  .input(v.union([CursorSchema, ResetCursorSchema]))
  .output(SignInAttemptItemsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
