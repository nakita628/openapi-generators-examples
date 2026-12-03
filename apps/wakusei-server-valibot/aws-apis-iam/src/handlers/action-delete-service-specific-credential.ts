import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteServiceSpecificCredential = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteServiceSpecificCredential',
    description: 'Deletes the specified service-specific credential.',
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
      Action: v.literal('DeleteServiceSpecificCredential'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteServiceSpecificCredential = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteServiceSpecificCredential',
    description: 'Deletes the specified service-specific credential.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DeleteServiceSpecificCredential'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
