import { os } from '@orpc/server'
import * as z from 'zod'
import { AssociationSessionSchema } from '../components'

export const getAssociationsessionsStart = os
  .route({
    method: 'GET',
    path: '/associationsessions/start',
    tags: ['associationsessions'],
    description:
      'Create an association session for initiating an association with an AdSense user.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      productCode: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['AFC', 'AFG', 'AFMC', 'AFS', 'AFV'])),
      ),
      websiteUrl: z.string(),
      callbackUrl: z.string().exactOptional(),
      userLocale: z.string().exactOptional(),
      websiteLocale: z.string().exactOptional(),
    }),
  )
  .output(AssociationSessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssociationsessionsVerify = os
  .route({
    method: 'GET',
    path: '/associationsessions/verify',
    tags: ['associationsessions'],
    description:
      'Verify an association session after the association callback returns from AdSense signup.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      token: z.string(),
    }),
  )
  .output(AssociationSessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
