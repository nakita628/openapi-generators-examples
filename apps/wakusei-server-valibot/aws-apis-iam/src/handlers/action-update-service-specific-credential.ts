import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionUpdateServiceSpecificCredential = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateServiceSpecificCredential',
    description:
      "Sets the status of a service-specific credential to <code>Active</code> or <code>Inactive</code>. Service-specific credentials that are inactive cannot be used for authentication to the service. This operation can be used to disable a user's service-specific credential as part of a credential rotation work flow.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      UserName: v.optional(
        v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
      ),
      ServiceSpecificCredentialId: v.pipe(
        v.string(),
        v.regex(/[\w]+/),
        v.minCodePoints(20),
        v.maxCodePoints(128),
      ),
      Status: v.picklist(['Active', 'Inactive']),
      Action: v.literal('UpdateServiceSpecificCredential'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateServiceSpecificCredential = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateServiceSpecificCredential',
    description:
      "Sets the status of a service-specific credential to <code>Active</code> or <code>Inactive</code>. Service-specific credentials that are inactive cannot be used for authentication to the service. This operation can be used to disable a user's service-specific credential as part of a credential rotation work flow.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('UpdateServiceSpecificCredential'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
