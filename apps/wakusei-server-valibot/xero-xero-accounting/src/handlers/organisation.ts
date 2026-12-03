import { os } from '@orpc/server'
import * as v from 'valibot'
import { ActionsSchema, CISOrgSettingsSchema, OrganisationsSchema } from '../components'

export const getOrganisation = os
  .route({
    method: 'GET',
    path: '/Organisation',
    tags: ['Accounting'],
    summary: 'Retrieves Xero organisation details',
    successDescription:
      'Success - return response of type Organisation array with all Organisation',
  })
  .output(OrganisationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationActions = os
  .route({
    method: 'GET',
    path: '/Organisation/Actions',
    tags: ['Accounting'],
    summary:
      'Retrieves a list of the key actions your app has permission to perform in the connected Xero organisation.',
    successDescription: 'Success - return response of type Actions array with all key actions',
  })
  .output(ActionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationOrganisationIDCISSettings = os
  .route({
    method: 'GET',
    path: '/Organisation/{OrganisationID}/CISSettings',
    tags: ['Accounting'],
    summary: 'Retrieves the CIS settings for the Xero organistaion.',
    successDescription:
      'Success - return response of type Organisation array with specified Organisation',
  })
  .input(
    v.object({
      OrganisationID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(CISOrgSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
