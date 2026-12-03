import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  CursorSchema,
  IntrospectionSchema,
  ItemUsageItemsSchema,
  ResetCursorSchema,
  SignInAttemptItemsSchema,
} from './components'

export const contract = {
  getApiAuthIntrospect: oc
    .route({
      method: 'GET',
      path: '/api/auth/introspect',
      tags: ['auth'],
      summary: 'Performs introspection of the provided Bearer JWT token',
      successDescription: 'Introspection object',
    })
    .output(IntrospectionSchema),
  postApiV1Itemusages: oc
    .route({
      method: 'POST',
      path: '/api/v1/itemusages',
      tags: ['api-v1'],
      summary: 'Retrieves item usages',
      description: 'This endpoint requires your JSON Web Token to have the *itemusages* feature.',
      successDescription: 'Item usages response object',
    })
    .input(v.union([CursorSchema, ResetCursorSchema]))
    .output(ItemUsageItemsSchema),
  postApiV1Signinattempts: oc
    .route({
      method: 'POST',
      path: '/api/v1/signinattempts',
      tags: ['api-v1'],
      summary: 'Retrieves sign-in attempts',
      description:
        'This endpoint requires your JSON Web Token to have the *signinattempts* feature.',
      successDescription: 'Sign-in attempts response object',
    })
    .input(v.union([CursorSchema, ResetCursorSchema]))
    .output(SignInAttemptItemsSchema),
}
